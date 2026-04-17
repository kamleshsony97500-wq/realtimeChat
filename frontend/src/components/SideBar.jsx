import { IoIosSearch } from "react-icons/io"
import dp1 from "../assets/dp1.png"
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from "react"
import { RxCross2 } from "react-icons/rx";
import { BiLogOutCircle } from "react-icons/bi";
import axios from "axios";
import { serverUrl } from "../main";
import { setOtherUsers, setSearchData, setSelectedUser, setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";



const SideBar = () => {
    const {userData, otherUsers,selectedUser,onlineUsers, searchData} = useSelector(state=>state.user)
    const [search, setSearch] = useState(false)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [input, setInput] = useState("")

    const handleLogout = async () =>{
         try {
            const result = await axios.get(`${serverUrl}/api/auth/logout`,
             {withCredentials:true})
             dispatch(setUserData(null))
            dispatch(setOtherUsers(null))
            navigate("/login")
            
         } catch (error) {
            console.log(error)
         }
    }


    const handleSearch = async () =>{
         try {
            const result = await axios.get(`${serverUrl}/api/user/search?query=${input}`,
             {withCredentials:true})
              console.log(result)
              dispatch(setSearchData(result.data))
              
         } catch (error) {
            console.log(error)
         }
    }

    useEffect(()=>{
      if(input){
        handleSearch()
      }
    }, [input])


  return (
    <div className={`lg:w-[30%] overflow-hidden relative w-full h-full lg:block bg-slate-200 ${!selectedUser? "block" : "hidden"}`}>

        <div className='w-15 h-15 rounded-full overflow-hidden flex items-center justify-center shadow-lg mt-2 bg-[#f02525] shadow-gray-400 top-0 left-75 text-white fixed botttom-5'
        onClick={handleLogout}>
       <BiLogOutCircle size={25} className="md:text-white"/>
       </div>


        {/* search container  */}
             {input.length>0 &&   <div className="w-full shadow-lg h-125 absolute overflow-y-auto flex-col flex gap-2.5 top-62.5 z-150 bg-white items-center pt-5">
             {searchData?.map((user)=>(
                <div className="w-[95%] bg-white border-b-2 border-gray-500 h-17.5 flex items-center gap-2.5 px-2.5 hover:bg-[#b2ccdf] cursor-pointer"
                onClick={()=>{
                  dispatch(setSelectedUser(user))
                  setInput("")
                  setSearch(false)
             }}>

            <div className="relative rounded-full flex items-center justify-center">
            <div className='w-15 bg-white h-15 rounded-full overflow-hidden flex items-center justify-center'>
           <img src={user.image || dp1} alt="" className='h-full'/>
            </div>

          { onlineUsers?.includes(user._id) && 
            <span className="w-4 h-4 rounded-full bg-[#3aff20] absolute bottom-1.5 -right-0.5"></span>}
          </div>

       <h1 className='text-[20px] font-semibold text-gray-800'>{user.name || user.userName}</h1>
          </div>
              
             ))}
            </div>}
          

       <div className='w-full h-75 bg-[#20c7ff] rounded-b-[30%] shadow-lg shadow-gray-200 flex flex-col justify-center px-5'>
        <h1 className='text-[25px] font-bold text-white'>chatly</h1>
        <div className="w-full flex items-center justify-between">
            <h1  className='text-[25px] font-bold text-gray-800'>
              Hii, {userData.name || "user"}</h1>
            <div className='w-15 h-15 bg-white rounded-full overflow-hidden flex items-center justify-center shadow-lg shadow-gray-400' onClick={()=>navigate("/profile")}>
           <img src={userData.image || dp1} alt="" className='h-full'/>
       </div>
        </div>

        {/* serach here */}
       <div className="w-full flex items-center gap-5 overflow-y-auto py-2.5">
         {!search &&  <div className='w-15 h-15 rounded-full overflow-hidden flex items-center justify-center shadow-lg mt-2 shadow-gray-400 bg-white' onClick={()=>setSearch(true)}>
       <IoIosSearch size={25} />
       </div>}

       {search && 
         <form className="w-full relative h-15 shadow-lg shadow-gray-400 bg-white flex items-center gap-2.5 mt-3 rounded-full overflow-hidden px-5">
          <IoIosSearch size={25} className="cursor-pointer"/>
          <input type="text" placeholder="search users...." className="w-full h-full p-2.5 outline-none border-0 text-[17px]"
          value={input} onChange={(e)=>setInput(e.target.value)}/>
          <RxCross2 size={25} className="cursor-pointer" onClick={()=>setSearch(false)}/>

          
        </form>}

        {!search && otherUsers?.map((user)=>(
           onlineUsers?.includes(user._id) && 
          <div className="relative rounded-full shadow-lg shadow-gray-400 flex items-center justify-center mt-2.5 cursor-pointer" onClick={()=>dispatch(setSelectedUser(user))}>
            <div className='w-15 bg-white h-15 rounded-full overflow-hidden flex items-center justify-center'>
           <img src={user.image || dp1} alt="" className='h-full'/>
       </div>
       <span className="w-4 h-4 rounded-full bg-[#3aff20] absolute bottom-1.5 -right-0.5 shadow-md shadow-gray-400 "></span>
          </div>
        ))} 
        
       </div>
      </div>

      {/* other container */}
      <div className="w-full h-[50%] overflow-auto flex flex-col gap-5 items-center mt-3">
        {otherUsers?.map((user)=>(
          <div className="w-[95%] bg-white h-15 flex items-center gap-2.5  shadow-lg shadow-gray-40 rounded-full hover:bg-[#b2ccdf] cursor-pointer"
          onClick={()=>dispatch(setSelectedUser(user))}>

            <div className="relative rounded-full shadow-lg shadow-gray-400 flex items-center justify-center mt-2.5">
            <div className='w-15 bg-white h-15 rounded-full overflow-hidden flex items-center justify-center'>
           <img src={user.image || dp1} alt="" className='h-full'/>
       </div>

       { onlineUsers?.includes(user._id) && 
       <span className="w-4 h-4 rounded-full bg-[#3aff20] absolute bottom-1.5 -right-0.5 shadow-md shadow-gray-400 "></span>}
          </div>

       <h1 className='text-[20px] font-semibold text-gray-800'>{user.name || user.userName}</h1>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SideBar
