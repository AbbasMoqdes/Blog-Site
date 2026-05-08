const express = require("express")
const DBconnect = require('./config/db.js')
const cookieParser = require('cookie-parser');

DBconnect()
const port = 3000;
const app = express()
app.use(express.json())
app.use(cookieParser())
app.get('/', (req, res) => {
  res.send('Hello to the Future!')
})

const userrouter = require('./routes/user.routes.js')
app.use('/api/user', userrouter)

const postsrouter = require('./routes/post.routes.js')
app.use('/api/post', postsrouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
