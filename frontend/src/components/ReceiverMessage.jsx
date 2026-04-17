import { useEffect, useRef } from "react"
import { useSelector } from "react-redux"
import dp1 from "../assets/dp1.png"

const ReceiverMessage = ({image, message}) => {
    const scroll = useRef()
    const {selectedUser} = useSelector(state=>state.user)


    useEffect(()=>{
       scroll?.current.scrollIntoView({behavior:"smooth"})
     }, [image,message])

     const handleImageScroll = async ()=>{
    scroll?.current.scrollIntoView({behavior:"smooth"})
  }

  return (
   <div className="flex items-start gap-2.5">

    <div className='w-10 h-10 bg-white rounded-full overflow-hidden flex items-center justify-center shadow-lg shadow-gray-400'>
          <img src={selectedUser.image || dp1} alt="" className='h-full'/>
     </div>
   
         <div ref={scroll} className='w-fit max-w-125 bg-[rgb(23,151,194)] px-5 py-2.5 text-white text-[19px] rounded-2xl rounded-tl-none relative left-0  shadow-lg shadow-gray-400 gap-2.5 flex flex-col'>
           {image &&  <img src={image || dp1} alt="" className="w-30 rounded-lg" onLoad={handleImageScroll}/>}
         
         {message &&  <span>{message}</span>}
         </div>
   
         
        
       </div>
  )
}

export default ReceiverMessage
