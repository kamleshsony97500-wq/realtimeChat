import http from "http"
import { Server } from "socket.io"
import express from "express"

let app = express()
const server = http.createServer(app)
const io = new Server(server,{
    cors:{
        origin:"https://realtimechat-3slw.onrender.com",
    }
})

// connect to backend to frontend connection //
 const userSocketMap = {}
 export const getReceiverSocketId = (receiver)=>{
    return userSocketMap[receiver]
 }

io.on("connection", (socket)=>{
    const userId = socket.handshake.query.userId
    if(userId!=undefined){
        // console.log(userId, socket.id)
        userSocketMap[userId]=socket.id
    }
   // send all user online id //
   io.emit("getOnlineUsers", Object.keys(userSocketMap))

    socket.on("disconnect", ()=>{
     // after disconnect id delete  //
     delete userSocketMap[userId]
    io.emit("getOnlineUsers", Object.keys(userSocketMap))

    })
})

export {app, server, io}
