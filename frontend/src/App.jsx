import { Navigate, Route, Routes } from "react-router-dom"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import { ToastContainer } from 'react-toastify';
import { useDispatch, useSelector } from "react-redux";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import { useEffect } from "react";
import {io} from "socket.io-client"
import { serverUrl } from "./main";
import { setOnlineUsers, setSocket } from "./redux/userSlice";
import useGetCurrentUser from "./customHooks/useGetCurrentUser";
import useGetOtherUsers from "./customHooks/useGetOtherUsers";

function App() {
   useGetCurrentUser()
   useGetOtherUsers()
   
   const {userData, socket} = useSelector(state=>state.user)
   const dispatch = useDispatch()


   useEffect(()=>{

    if(userData){
     const socketio = io(`${serverUrl}`, {
       query:{
        userId:userData?._id
       }
     })
     dispatch(setSocket(socketio))
     
    //  event exist from socket.js from backend //
     socketio.on("getOnlineUsers", (users)=>{
       dispatch(setOnlineUsers(users))
     })

      return ()=>socketio.close()

    }else{
      if(socket){
        socket.close()
        dispatch(setSocket(null))
      }
    }
     
    

   }, [userData])


  return (
   <>
  <Routes>
    <Route path="/login" element={!userData?<Login/> : <Navigate to={"/"}/>}/>
    <Route path="/signup" element={!userData?<SignUp/> : <Navigate to={"/profile"}/>}/>
    <Route path="/" element={userData?<Home/> : <Navigate to={"/login"}/>}/>
    <Route path="/profile" element={userData?<Profile/> : <Navigate to={"/signup"}/>}/>
    
  </Routes>
   <ToastContainer />
   </>
  )
}

export default App
