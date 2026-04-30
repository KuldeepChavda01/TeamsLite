import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config()

const connectToMongoDB = async () => {
    try {
        mongoose.connect(process.env.MONGO_URI)
        console.log("Database connection success")
    } catch (error) {
        console.log("Couldn't connect to database:", error.message)
    }
}

export default connectToMongoDB