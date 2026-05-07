const jwt = require('jsonwebtoken')
require('dotenv').config()

const verifytoken = async (req,res,next) => {
    try {
        //Checking the header
        const authheader= req.headers?.authorization
        if(!authheader){
            return res.status(401).json({message:"no token provided"})
        }
        
        //Extracting the token from the header

        const token = authheader.split(" ")[1]

        if(!token){
            return res.status(401).json({message:"invalid token"})

        }

        //verifying the user
        const decode = jwt.verify(token,process.env.JWT_Secret)

        if(!decode){
            return res.status(401).json({message:"invalid token or expired"})
        }

        req.user = decode

        next()
    } catch (error) {
        console.error(error)
        res.status(403).json({message:'Invalid token or expired'})
    }
}

module.exports = verifytoken