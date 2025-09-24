import { useDispatch } from 'react-redux'
import { assets } from '../assets/images/assets'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Logout from '../auth/Logout'
import { setSidebarOpenMobile } from '../redux/slices/sideBarSlice'

const Header = ({ name }) => {
  const dispatch = useDispatch()
  const [isLogout, setIsLogout] = useState(false)
  const [isNewNotification, setIsNewNotification] = useState(false);
  
  useEffect(() => { setIsNewNotification(true) }, []);
  return (
    <>
      <header className="py-3.5 2xl:py-5 px-5 lg:px-7 2xl:px-9">
        <div className="flex items-center">
          <div className="flex items-center space-x-3.5 lg:space-x-0">
            <span className="icon-mobile-menu text-[18px] lg:text-[20px] 2xl:text-[24px] block lg:hidden cursor-pointer" onClick={() => dispatch(setSidebarOpenMobile(true))} ></span>
            <h3>{name}</h3>
          </div>
          <div className="flex items-center ml-auto space-x-3.5 lg:space-x-5 2xl:space-x-7">
            <div className="w-full max-w-[350px] hidden md:flex items-center bg-white rounded-[20px] border border-l2 px-2 md:px-3 xl:px-5 py-2 xl:py-2.5">
              <label htmlFor="search">
                <span className="icon-search text-g7 block text-[24px] cursor-pointer"></span>
              </label>
              <input type="text" id="search" className="w-full outline-none bg-transparent text-d3 pl-2.5 text-g7" placeholder="Search" />
            </div>
            <div className="relative group">
              {
                isNewNotification &&
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF4423] absolute right-1 top-0"></span>
              }
              <div className="w-9 h-9 lg:w-10 lg:h-10 xl:w-11 xl:h-11 rounded-full bg-white border border-l2 flex items-center justify-center cursor-pointer">
                <span className="icon-notification text-[18px] lg:text-[20px] xl:text-[24px] text-g7"></span>
              </div>
              <div className="w-full min-w-80 sm:min-w-96 lg:min-w-[440px] h-auto bg-white rounded-xl overflow-y-auto absolute top-16 -right-10 md:right-0 anim translate-y-8 group-hover:-translate-y-0 invisible group-hover:visible z-10">
                <h4 className="text20 text-g1 font-semibold bg-white p-4 border-b border-l2">Notification</h4>
                <div className="h-[440px] overflow-y-scroll">
                  {[...Array(5)].map((_, index) => (

                    <div className="py-2 lg:py-3 px-2 lg:px-4 flex items-start bg-white space-x-3 hover:bg-l4 cursor-pointer group" key={index}>
                      <div>
                        <div className="w-8 h-8 rounded-full bg-l4 group-hover:bg-white  flex items-center justify-center">
                          <span className="icon-notification text-[10px] text-g7"></span>
                        </div>
                      </div>
                      <div className="relative w-full">
                        <span className="inline-block text-g1 text-12 lg:text-14 font-medium">New Inquiry Alert!</span>
                        {/* <span className="w-1.5 h-1.5 rounded-full bg-primary block absolute right-0 top-2"></span> */}
                        <p className="text-g1 text-14 xl:text-16 font-medium mt-1">John Doe <span className="text-g6">Just send Inquiry</span> for New MG ZS</p>
                        <p className="text-g6 text-12 font-normal mt-2 lg:mt-3">Today at 9:42 AM</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end p-4">
                  <Link to={'../notification'} className="text-primary">View All</Link>
                </div>
              </div>
            </div>
            <div className="relative ml-0 md:ml-10 lg:ml-14 xl:ml-20 2xl:ml-36 group">
              <div className="w-9 h-9 lg:w-10 lg:h-10 xl:w-11 xl:h-11 rounded-full cursor-pointer">
                <img src={assets.profile} alt="profile" />
              </div>
              <div className="absolute top-14 right-0 anim bg-white border border-l2 rounded-xl py-3 px-2 z-20 translate-y-8 group-hover:-translate-y-0 invisible group-hover:visible">
                <ul>
                  <li>
                    <Link to={"../personal-info"} className="flex items-center space-x-2 p-1 cursor-pointer">
                      <span className="icon-edit text-[18px] text-g1"></span>
                      <span className="inline-block text-12 md:text-14 font-medium text-g1 text-nowrap">Personal Information</span>
                    </Link>
                  </li>
                  <li>
                    <Link className="flex items-center space-x-2 p-1 cursor-pointer" onClick={() => setIsLogout(true)}>
                      <span className="icon-logout text-[18px] text-[#DC2626]"></span>
                      <span className="inline-block text-12 md:text-14 font-medium text-[#DC2626] text-nowrap">Logout</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>

      {isLogout && <Logout onClose={() => setIsLogout(false)} />}
    </>
  )
}

export default Header