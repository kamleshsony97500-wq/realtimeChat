import React, { useEffect, useState } from 'react'
import { IoIosArrowRoundBack } from 'react-icons/io'
import { useNavigate } from 'react-router-dom'
import dp1 from "../assets/dp1.png"
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedUser } from '../redux/userSlice'
import { RiEmojiStickerLine } from "react-icons/ri";
import { FaImages } from "react-icons/fa6";
import { RiSendPlane2Fill } from "react-icons/ri";
import EmojiPicker from 'emoji-picker-react';
import SenderMessage from './SenderMessage'
import ReceiverMessage from './ReceiverMessage'
import axios from "axios"
import { serverUrl } from "../main";
import { useRef } from 'react'
import { setMessages } from '../redux/messageSlice'

const MessageArea = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [showPicker, setShowPicker] = useState(false)
  const [input, setInput] = useState("")
  const [frontendImage, setFrontendImage] = useState("")
  const [backendImage, setBackendImage] = useState("")

  const image = useRef()
  const {messages} = useSelector(state=>state.message)
  const {userData,selectedUser, socket} = useSelector(state=>state.user)

  const handleImage = (e) =>{
      let file = e.target.files[0]
      setBackendImage(file)
      setFrontendImage(URL.createObjectURL(file))
    }


 const handleSendMessage = async (e) => {
       e.preventDefault()

       if (input.trim().length === 0 && !backendImage) return;

    try {
      const formData = new FormData()
        formData.append("message", input)

        if(backendImage){
            formData.append("image", backendImage)
          }

      const result = await axios.post(`${serverUrl}/api/message/send/${selectedUser._id}`,formData,{withCredentials:true})
      // console.log(result.data)
      // purana message bhi osai rahe or naya message push hojaye
      dispatch(setMessages([...messages, result.data]))

      setInput("")
      setFrontendImage(null)
      setBackendImage(null)
      
    } catch (error) {
      console.log(error)
    }
 }

 
  const onEmojiClick = async (emojiData) =>{
    //  use concat here //
    setInput(prevInput=>prevInput+emojiData.emoji)
    setShowPicker(false)
  }

  // use socket io //
  useEffect(()=>{
    socket.on("newMessage", (mess)=>{
      dispatch(setMessages([...messages,mess]))
    })

    return ()=>socket.off("newMessage")
  }, [messages, setMessages])

  return (
    <div className={`lg:w-[70%] ${selectedUser? "flex" : "hidden"} lg:block relative w-full h-full bg-slate-200 border-l-2 border-gray-300`}>

     <input type="file" ref={image} hidden accept='image/*' onChange={handleImage}/>

      {selectedUser && 
        <div className='w-full h-screen flex flex-col'>  
        <div className='w-full h-25 bg-[#1797c2] rounded-b-[25px] shadow-lg shadow-gray-200 flex  items-center px-5 gap-5'
      onClick={()=>dispatch(setSelectedUser(null))}>
     <div className='cursor-pointer' onClick={()=>navigate("/")}>
        <IoIosArrowRoundBack size={40} className='text-white'/>
     </div> 
     <div className='w-12 h-12 bg-white rounded-full overflow-hidden flex items-center justify-center shadow-lg shadow-gray-400'>
     <img src={selectedUser?.image || dp1} alt="" className='h-full cursor-pointer'/>
     </div>    
      <h1 className='text-[20px] font-semibold text-white'>
        {selectedUser?.name || "user"}
      </h1>
     </div>

       

     <div className='w-full h-[77vh] md:h-[70vh] flex flex-col py-14 px-5 overflow-auto gap-5'>
      {showPicker && <div className='bottom-30 absolute left-5'>
        <EmojiPicker height={320} width={250} className='shadow-lg z-100'
        onEmojiClick={onEmojiClick}/></div> }
       
       {messages && messages.map((mess)=>(
         mess.sender==userData?._id?<SenderMessage image={mess.image} message={mess.message}/>
         : <ReceiverMessage image={mess.image} message={mess.message}/>
       ))}
      
     </div>
     </div>
     }

     {!selectedUser && 
       <div className='w-full h-full flex flex-col items-center justify-center'>
        <h1 className='text-[50px] font-bold text-gray-700'>welcome to chatly</h1>
        <span className='text-[30px] font-semibold text-gray-700'>Chat Friendly !</span>
      </div>}


    {/* input area here */}
   {selectedUser &&  <div className='w-full lg:w-[70%] h-25 fixed md:bottom-0 bottom-5 flex items-center justify-center'>
    <img src={frontendImage} alt="" className='w-20 absolute bottom-25 right-[20%] rounded-lg shadow-lg shadow-gray-400'/>
      <form className='w-[95%] lg:w-[70%] bg-[#1797c2] h-15 shadow-lg shadow-gray-400 rounded-full flex items-center gap-5 px-5 relative' onSubmit={handleSendMessage}>
        
      
      <div onClick={()=>setShowPicker(!showPicker)}>
        <RiEmojiStickerLine size={25} className='text-white cursor-pointer'/>
      </div>

      

      <input type="text" className='w-full h-full px-2.5 outline-none border-0 text-[19px] text-white bg-transparent placeholder-white' placeholder='Message'
      value={input} onChange={(e)=>setInput(e.target.value)}/>

      <div onClick={()=>image.current.click()}>
         <FaImages size={25} className='text-white cursor-pointer'/>
      </div>
      
    {(input.trim().length > 0 || backendImage) && (
  <button>
    <RiSendPlane2Fill size={25} className="text-white cursor-pointer" />
  </button>
)}
    </form>
   
    </div>}
    </div>
  )
}

export default MessageArea
