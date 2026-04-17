import { useEffect, useRef } from "react"
import dp1 from "../assets/dp1.png"
import { useSelector } from "react-redux"

const SenderMessage = ({image, message}) => {
  const scroll = useRef()
  const {userData} = useSelector(state=>state.user)

  useEffect(()=>{
    scroll?.current.scrollIntoView({behavior:"smooth"})
  }, [image,message])

  const handleImageScroll = async ()=>{
    scroll?.current.scrollIntoView({behavior:"smooth"})
  }
  return (
    <div className="flex items-start gap-2.5">

      <div ref={scroll} className='w-fit max-w-125 bg-[rgb(23,151,194)] px-5 py-2.5 text-white text-[19px] rounded-2xl rounded-tr-none relative right-0 ml-auto shadow-lg shadow-gray-400 gap-2.5 flex flex-col'>
        {image &&  <img src={image} alt="" className="w-30 rounded-lg" onLoad={handleImageScroll}/>}
      
      {message &&  <span>{message}</span>}
      </div>

      <div className='w-10 h-10 bg-white rounded-full overflow-hidden flex items-center justify-center shadow-lg shadow-gray-400'>
       <img src={userData.image || dp1} alt="" className='h-full'/>
      </div>
     
    </div>
  )
}

export default SenderMessage
