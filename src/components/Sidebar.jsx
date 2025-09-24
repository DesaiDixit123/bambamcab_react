import MenuLeftBar from './MenuLeftBar'
import { Outlet } from 'react-router-dom'
import { useToggleSideBar } from '../redux/slices/sideBarSlice'

const Sidebar = () => {
  const isOpen = useToggleSideBar();

  return (
    <>
      <div className={`flex w-full side_bar  ${isOpen ? '' : 'active'}`} id="open">
        <MenuLeftBar />
        <div className="w-full lg:w-[calc(100%-256px)] xl:w-[calc(100%-320px)] h-screen overflow-y-auto main anim">
          <Outlet />
        </div>
      </div>
    </>
  )
}

export default Sidebar