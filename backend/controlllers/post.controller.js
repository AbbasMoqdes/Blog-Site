const Post = require('../models/post.model.js')
const User = require('../models/user.model.js')

const CreatePost = async (req,res) => {
    try {
        const {title, description} = req.body
        const userid = req.user.id

        const post = await Post.create({
            title,
            description,
            user: userid
        })
        res.status(200).json({
            message: "Post Created Succesfully!"
        })


    } catch (error) {
        console.error(error)
        res.status(500).json({
            message:"Internal Error occured while creating new post"
        })
    }
}

const Getposts = async (req,res) => {
    try {

        const posts = await Post.find()
        res.json(posts)

    } catch (error) {
        console.error(error)
        res.status(500).json({
            message: "Internal Error while getting the posts"
        })
    }

    
}


const GetUserPosts = async (req,res) => {
    try {
        const user = req.user.id
        const posts = await Post.find({user: user})
        res.json(posts)


    } catch (error) {
        console.error(error)
        res.status(500).json({
            message:"Internal Error while getting user's posts"
        })
    }
}

const dellpost = async (req,res) => {
    try {
        const {id} = req.body
        const user = req.user.id

        const post = await Post.findById(id)

        if(!post){
            return res.status(404).json({message:"Post not found!"})
        }
        if(post.user.toString() !== user){
            return res.status(403).json({message:"Only creater can delete"})
        }

        const del = await Post.findByIdAndDelete(id)
        res.status(200).json({message:"Post deleted "})

    } catch (error) {
        console.error(error)
        res.status(500).json({
            message:"Internal Error While deleting the post"
        })
    }
}

const editpost = async (req,res) => {
    try {
        const user  = req.user.id
        const {id} = req.body
        const post = await Post.findById(id)

        if(!post){
            return res.status(404).json({message:"Invalid id, Post doesn't exist"})
        }

        if(!(post.user.toString() === user)){
            return res.status(403).json({message:'only creater can edit the post'})
        }

        const editpost  = await Post.findByIdAndUpdate(post._id, req.body , {new:true})

        res.status(200).json({message:"Post Edited"})



    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Internal Error in editpost"})
    }
}


module.exports = {CreatePost,Getposts,GetUserPosts,dellpost,editpost}