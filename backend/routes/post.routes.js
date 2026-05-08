const express = require("express")
const verifytoken = require("../middlewares/jwt.middleware.js")
const route = express.Router()
const {CreatePost,Getposts,GetUserPosts,dellpost,editpost} = require('../controlllers/post.controller.js')

route.post('/createpost',verifytoken, CreatePost)
route.get('/getposts',verifytoken, Getposts)
route.delete('/delpost/:id',verifytoken, dellpost)
route.put('/editpost/:id',verifytoken, editpost)
route.get('/userposts',verifytoken, GetUserPosts)

module.exports = route