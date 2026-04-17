import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { serverUrl } from '../main'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedUser, setUserData } from '../redux/userSlice'

const Login = () => {
    const navigate = useNavigate()
    const [shop,setShop] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const dispatch = useDispatch()
    


    const handleSignIn = async (e) =>{
        e.preventDefault()
        setLoading(true)
       try {
        const result = await axios.post(`${serverUrl}/api/auth/login`,{
         email,
         password
        }, {withCredentials:true})
        // console.log(result)
        dispatch(setUserData(result.data))
        dispatch(setSelectedUser(null))
        navigate("/")
        setLoading(false)
        toast.success("Login Successfully ")
        setEmail("")
        setPassword("")
        
       } catch (error) {
          console.log(error)
           toast.error(error.response.data.message)
            setLoading(false)
       }
    }

  return (
    <div className='w-full h-screen bg-slate-200 flex items-center justify-center'>
      <div className='w-full max-w-125 h-140 bg-white rounded-lg shadow-lg shadow-gray-200 flex flex-col gap-8'>
        <div className='w-full h-50 bg-[#19cdff] rounded-b-[30%] shadow-lg shadow-gray-200 flex items-center justify-center'>
          <h1 className='text-gray-600 font-black text-[19px]'>
            Login to <span className='text-white'>chatly</span>
          </h1>
        </div>
      

      <form className='w-full flex flex-col gap-5 items-center' onSubmit={handleSignIn}>
        
         <input type="email" placeholder='email' className='w-[90%] h-12 outline-none border-2 border-[#20c7ff] px-5 py-2.5 bg-white rounded-lg shadow-lg shadow-gray-200'
         required
         value={email}
         onChange={(e)=>setEmail(e.target.value)}/>

         <div className='w-[90%] h-12 border-2 border-[#20c7ff] overflow-hidden rounded-lg shadow-lg shadow-gray-200 relative'>
            <input type={`${shop? "text" : "password"}`} placeholder='password' className='w-full h-full outline-none  px-5 py-2.5 bg-white'
            required
            value={password}
            onChange={(e)=>setPassword(e.target.value)}/>

            <span className='absolute top-2 right-5 text-[19px] text-[#20c7ff] font-semibold cursor-pointer'
            onClick={()=>setShop(!shop)}>
                {`${shop? "hidden" : "show"}`}</span>
         </div>

         <button className='px-5 py-2.5 bg-[#20c7ff] rounded-2xl shadow-lg shadow-gray-400 text-[20px] w-50 mt-5 font-semibold hover:shadow-inner' disabled={loading}>
            {loading?"loading..." : "Login"}
        </button>

            <p className='cursor-pointer' onClick={()=>navigate("/signup")}>
                Want to create a new account?
            <span className='text-[#20c7ff] font-bold'>SignUp</span></p>
      </form>
    </div>
    </div>
  )
}

export default Login
