const User = require('../models/user.model.js')
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt')
require('dotenv').config()

const signup = async (req,res) => {
    try {

        //Getting data from body
        const {name,email, password, username} = req.body

        // Every field is required
        if([name,email,password,username].some(field => !field?.trim())){
            return res.status(400).json({message:'all fields are required'})
        }

        // Checking Duplicate
        const existinguser = await User.findOne({
            $or: [{email},{username}]
        })

        if(existinguser){
            return res.status(400).json({message:'User Already exist'})
        }

        // Creating new user
        const newuser = await User.create({
            name: name,
            email: email,
            password: password,
            username: username
        })
        res.status(201).json({message:"User created Succesfully"})

    } catch (error) {
        console.error(error)
        res.status(500).json({message:'Internal Error'})
    }
}

const login = async (req,res) => {
   try {
     //Getting Data
     const {email,username, password} = req.body
 
     if((!email && !username) || !password){
         return res.status(400).json({message:'All fields are required'})
     }
 
     //Checking for user
     const user = await User.findOne({
         $or: [{username},{email}]
     })
     if(!user){
         return res.status(409).json({message:"Invalid Credentials"})
     }
 
     //Password Verifying
     const passconfirm = await bcrypt.compare(password, user.password)
 
     if(!passconfirm){
         return res.status(409).json({message:'Invalid Credentials'})
     }
 
     const accesstoken = jwt.sign(
         { id: user._id},
         process.env.JWT_Secret,
         {
             expiresIn : '1h'
         }
     )
     
     const refreshToken = jwt.sign(
         {id: user._id}, 
         process.env.JWT_Refresh,
         {
             expiresIn: "7d"
         }
     )
 
     user.refreshToken = refreshToken
     await user.save()
     res.cookie('refreshToken', refreshToken, {
         httpOnly: true,
         secure: true,
     })
 
     res.status(201).json({message:"logged succesfully", accesstoken: accesstoken})
   } catch (error) {
    console.error(error)
    res.status(500).json({message:"Internal Error (Login Side)"})
   }
}

const refreshtoken = async (req,res) => {
    try {
        //getting refresh token from cookies
        const token = req.cookies.refreshToken
        if(!token){
            return res.status(401).json({message:"no Token found"})
        }

        //verifying the token
        const decode = jwt.verify(token, process.env.JWT_Refresh)
        
        const user = decode.id
        //verifying the user_token
        const userdata = await User.findById(user)

        if(!userdata){
            return res.status(401).json({message:"User doesn't exist"})
        }

        //Checking User's refresh token in DB
        if(!userdata.refreshToken){
            return res.status(401).json({message:"User's refresh token doesn't exist"})
        }

        //Confirmation of the refresh token and user's sended one
        if(!(userdata.refreshToken === token)){
            return res.status(403).json({message:"No User Matched"})
        }


        const accesstoken = jwt.sign({ id : user}, JWT_Secret,{
            expiresIn : "1h"
        })

        res.json(accesstoken)
        
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Internal Error (Refresh side)"})
    }
}

const Dashboard = async (req,res) => {
    try {
        
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Internal Error Dashboard"})
    }
}

module.exports = {signup,login,refreshtoken}