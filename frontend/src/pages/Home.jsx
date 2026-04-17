import SideBar from '../components/SideBar.jsx'
import MessageArea from '../components/MessageArea.jsx'
import useGetMessage from '../customHooks/useGetMessage'

const Home = () => {
  // ✅ Call hook at top level, not inside useEffect
  useGetMessage();

  return (
    <div className='w-full h-screen flex overflow-hidden'>
      <SideBar />
      <MessageArea />
    </div>
  )
}

export default Home;