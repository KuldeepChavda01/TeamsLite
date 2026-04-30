import express from "express"
import connectToMongoDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import teamRoutes from "./routes/teamRoutes.js"
import taskRoutes from "./routes/taskRoutes.js"
import dotenv from "dotenv"
import cors from "cors"

dotenv.config()

const app = express()
const port = process.env.PORT;

connectToMongoDB()

app.use(cors())
app.use(express.json())
app.use('/api/auth', authRoutes)
app.use('/api/team/', teamRoutes)
app.use('/api/task/', taskRoutes)

app.listen(port, () => {
    console.log("TeamsLite's backend listening on port:", port)
})