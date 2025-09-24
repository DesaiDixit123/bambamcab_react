import React, { useEffect, useState } from 'react'
import { setSidebarOpen, setSidebarOpenMobile, useToggleSideBar, useToggleSideBarMobile } from '../redux/slices/sideBarSlice'
import { useDispatch } from 'react-redux'
import { MainMenu } from '../common/CommonArray';
import { assets } from '../assets/images/assets';
import { Link, NavLink } from 'react-router-dom';
let openInMenu = [];

const MenuLeftBar = () => {
  const [mainMenus, setMainMenus] = useState([]);
  const dispatch = useDispatch();
  const isOpen = useToggleSideBar();
  const isOpenMobile = useToggleSideBarMobile();

  useEffect(() => {
    const mainMenuData = MainMenu.map((menu) => ({
      ...menu,
      isOpen: false, // Initialize all menus as closed
    }));
    openInMenu = mainMenuData;
    setMainMenus(openInMenu);
  }, [MainMenu]);

  return (
    <>
      <aside id="open_sidebar" className={`w-full bg-black/30 lg:bg-transparent lg:w-72 xl:w-[320px] h-screen p-0 lg:p-5 lg:pr-0 fixed inset-y-0 left-0 lg:relative anim lg:translate-x-0 z-50 ${isOpenMobile ? "-translate-x-0" : "-translate-x-full"}`}>
        <div className="w-64 lg:w-full h-full rounded-[20px] bg-white overflow-y-auto">
          <div className="w-7 h-7 rounded-full bg-primary hidden lg:flex items-center justify-center absolute -right-3.5 top-20 z-50 cursor-pointer" onClick={() => { dispatch(setSidebarOpen(!isOpen)) }}>
            <span className="icon-left text-[16px] lg:text-[18px] 2xl:text-[20px] text-white"></span>
          </div>
          <div className="w-7 h-7 rounded-full bg-primary flex lg:hidden items-center justify-center absolute left-60 top-20 z-50 cursor-pointer" onClick={() => { dispatch(setSidebarOpenMobile(false)) }}>
            <span className="icon-left text-[16px] lg:text-[18px] 2xl:text-[20px] text-white"></span>
          </div>
          <div className="pt-5 lg:pt-6 2xl:pt-8 px-4 lg:px-5 2xl:px-7">
            <div className="border-b-[1.5px] border-l1 pb-4 lg:pb-6 2xl:pb-8">
              <Link to="">
                <img src={assets.logo} className="mx-auto" alt="logo" />
              </Link>
            </div>
          </div>
          <div className="py-3.5 lg:py-5 2xl:py-7 px-3.5">
            <ul className="space-y-1.5">
              {
                mainMenus.map((item, index) => {
                  return (
                    <li className="group relative" key={index}>
                      <NavLink to={item.route} className="nav_link anim group-hover:bg-[#FFF9EF]">
                        <span className="absolute w-5 rounded-[50%] -translate-x-1 group-hover:-translate-x-0 -left-[27px] inset-y-0 group-hover:visible invisible bg-primary anim"></span>
                        <span className={`${item?.icon} text-[18px] lg:text-[20px] xl:text-[24px] text-g7 group-hover:text-primary anim`}></span>
                        <span className="text16 text-g7 inline-block font-medium group-hover:text-primary whitespace-nowrap anim ml-2.5 lg:ml-3 xl:ml-3.5">{item.displayname}</span>
                      </NavLink>
                    </li>
                  )
                })}
            </ul>
          </div>
        </div>
      </aside>
    </>
  )
}

export default MenuLeftBar