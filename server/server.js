import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"

import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import moodRoutes from "./routes/moodRoutes.js"
import { connectDB } from "./config/db.js"

dotenv.config()
const app = express()
const PORT = process.env.PORT

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);
app.use(cookieParser());

app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/moods", moodRoutes)

app.listen(PORT, () => {
    console.log(`listening to PORT ${PORT}`);
    connectDB()
})