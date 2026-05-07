const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const Post = require("./post.model.js")

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,

    },
    email: {
        type: String,
        required: true,

    },
    password: {
        type: String,
        required: true
    },
    refreshToken: {
        type: String
    },
    role:{
        type:String,
        default: "user"
    },

}, { timestamps: true })

UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next()
    this.password = await bcrypt.hash(this.password, 10)
    next()
})




module.exports = mongoose.model('User', UserSchema)
