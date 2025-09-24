import { useEffect } from 'react';
import { assets } from '../assets/images/assets'
import { Outlet, useNavigate } from 'react-router-dom'

const AuthLayout = () => {
    const navigate = useNavigate()
    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            navigate('/bambam-hub');
        }
    }, []);
    return (
        <>
            <div className="w-full min-h-screen flex relative py-6 lg:py-8 2xl:py-10 px-5 2xl:px-6">
                <img src={assets.logo} className="absolute top-10 left-1/2 -translate-x-1/2 sm:left-56" alt="logo" />
                <div className="w-full sm:ml-5 md:ml-10 xl:ml-20 md:px-5 h-full my-auto flex flex-col items-center sm:items-start">
                    <img src={assets.login_bg2} className="sm:hidden block max-w-80 mx-auto" alt="login_bg2" />
                    <Outlet />
                </div>
                <img src={assets.login_bg} className="absolute w-full h-full inset-0 object-cover -z-10 hidden sm:block object-rightm" alt="login_bg" />
            </div>
        </>
    )
}

export default AuthLayout