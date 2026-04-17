import uploadOnCloudinary from "../config/cloudinary.js";
import conversationModel from "../models/conversation.model.js";
import messageModel from "../models/message.model.js";
import { getReceiverSocketId, io } from "../socket/socket.js";



export const sendMessage = async (req, res) =>{
      try {
        let sender = req.userId;
        let {receiver} = req.params;
        let {message} = req.body

        let image;
        if(req.file){
             image= await uploadOnCloudinary(req.file.path)   
        }

        let conversation = await conversationModel.findOne({
          participants:{$all:[sender, receiver]}
        })

        let newMessage = await messageModel.create({
            sender,
            receiver,
            message,
            image
        })

        if(!conversation){
            conversation = await conversationModel.create({
                participants:[sender, receiver],
                messages:[newMessage._id]
            })
        }else{
            conversation.messages.push(newMessage._id)
            await conversation.save()
        }
         
        // socket io use here for realtime chat //
        const receiverSocketId = getReceiverSocketId(receiver)
        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage", newMessage)
        }


        return res.status(201).json(newMessage)

        
      } catch (error) {
         return res.status(500).json({
            message:`send message error ${error}`
         })

      }
}


export const getMessages = async (req, res) => {
     try {
        let sender = req.userId;
        let {receiver} = req.params;
        
       let conversation = await conversationModel.findOne({
          participants:{$all:[sender, receiver]}
        }).populate("messages")

        if(!conversation){
           return res.status(200).json([]);
        }

         return res.status(200).json(conversation?.messages)
        
     } catch (error) {
        return res.status(500).json({
            message:`get message error ${error}`
         })

     }
}