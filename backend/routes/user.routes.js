const express = require('express')
const {login,signup,refreshtoken} = require('../controlllers/user.controller.js')
const route = express.Router()

route.post('/signup', signup)
route.post('/login', login)
route.post('/refresh', refreshtoken)


module.exports = route