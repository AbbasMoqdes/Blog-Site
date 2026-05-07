const mongoose = require("mongoose")

const DBconnect = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/blog')
        console.log('DB Connected Succesfully')
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}

module.exports = DBconnect