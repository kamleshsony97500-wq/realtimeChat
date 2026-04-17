import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
dotenv.config()
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import messageRouter from "./routes/message.routes.js"
import { app, server } from "./socket/socket.js"


const port = process.env.PORT || 5000


// const app =express() // convert socket io server comes from socket.js
app.use(cors({
    origin:"https://realtimechat-3slw.onrender.com",
    credentials:true
}))
app.use(express.json()); // ✅ required to read JSON body
app.use(cookieParser())


app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/message", messageRouter)


server.listen(port, ()=>{
    connectDB()
    console.log(`server started ${port}`)
})
