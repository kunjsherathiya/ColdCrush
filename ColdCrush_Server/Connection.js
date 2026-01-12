const { default: mongoose } = require("mongoose")
const { DB_URL } = require("./Contatnt")

function connectDB() {
    try {
        mongoose.connect(DB_URL || process.env.DB_URL)
        console.log("DB Connected")
    } catch (error) {
        console.log("DB Connection Loss")
    }
}

module.exports = connectDB