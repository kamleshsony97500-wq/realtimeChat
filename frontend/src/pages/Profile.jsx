import React from 'react'
import dp1 from "../assets/dp1.png"
import { IoCameraOutline } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useRef } from 'react';
import axios from "axios"
import { serverUrl } from '../main';
import { setUserData } from '../redux/userSlice';

const Profile = () => {
    const {userData} = useSelector(state=>state.user)
    const navigate = useNavigate()
    const [name, setName] = useState(userData.name || "")
    const [frontendImage,setFrontendImage] = useState(userData.image || dp1)
    const [backendImage,setBackendImage] = useState(null)
    const [saving, setSaving] = useState(false)


    const image = useRef()
    const dispatch = useDispatch()

    const handleImage = (e) =>{
      let file = e.target.files[0]
      setBackendImage(file)
      setFrontendImage(URL.createObjectURL(file))
    }

    const handleProfile = async (e) =>{
       e.preventDefault()
       setSaving(true)
        try {
          const formData = new FormData()
          formData.append("name", name)
          if(backendImage){
            formData.append("image", backendImage)
          }

          const result = await axios.put(`${serverUrl}/api/user/profile`, formData, {withCredentials:true})
          console.log(result)
          navigate("/")
          dispatch(setUserData(result.data))
          setSaving(false)
          
        } catch (error) {
          console.log(error)
          setSaving(false)
          
        }
    }

  return (
    <div className='w-full h-screen bg-slate-200 flex items-center justify-center flex-col gap-5 relative'>
     <div className='fixed top-5 left-5 cursor-pointer'
     onClick={()=>navigate("/")}>
        <IoIosArrowRoundBack size={50} className='text-red-500'/>
    </div>
     <div className='bg-white rounded-full border-4 border-[#20c7ff] shadow-lg shadow-gray-400 relative' onClick={()=>image.current.click()}>
       <div className='w-50 h-50 rounded-full overflow-hidden flex items-center justify-center'>
        <img src={frontendImage} alt="" className='h-full '/>
       </div>
       <div className='absolute bottom-4 cursor-pointer right-4 text-gray-700 w-9 h-9 rounded-full bg-[#20c7ff]'>
        <IoCameraOutline className='cursor-pointer absolute w-6 bottom-2 right-2 h-6 text-gray-700 shadow-lg shadow-gray-400'/>
       </div>
     </div>

     <form className='w-[95%] max-w-125 flex flex-col gap-5 items-center justify-center'
     onSubmit={handleProfile}>

      <input type="file" ref={image} hidden accept='image/*' onChange={handleImage}/>

       <input type="text" placeholder='Enter your name' className='w-[90%] h-12 outline-none border-2 text-gray-700 border-[#20c7ff] px-5 py-2.5 bg-white rounded-lg shadow-lg shadow-gray-400'
       required
       value={name}
       onChange={(e)=>setName(e.target.value)}/>


       <input type="text" value={userData?.userName}  readOnly className='w-[90%] h-12 outline-none border-2 border-[#20c7ff] px-5 py-2.5 bg-white rounded-lg shadow-lg shadow-gray-400 text-gray-400'/>


       <input type="email" value={userData?.email} readOnly className='w-[90%] h-12 outline-none border-2 text-gray-400 border-[#20c7ff] px-5 py-2.5 bg-white rounded-lg shadow-lg shadow-gray-400'/>

       <button className='px-5 py-2.5 bg-[#20c7ff] rounded-2xl shadow-lg shadow-gray-400 text-[20px] w-50 mt-5 font-semibold hover:shadow-inner' disabled={saving}>
        {saving? "Saving..." : "Save Profile"}
       </button>
     </form>
    </div>
  )
}

export default Profile
