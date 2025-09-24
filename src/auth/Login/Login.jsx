import React from 'react'
import { Link } from 'react-router-dom';
import LoginViaUserName from './components/LoginViaUserName';
import LoginViaOtp from './components/LoginViaOtp';

const Login = () => {
  const [isViaUserName, setIsViaUserName] = React.useState(true)

  
  return (
    <>
      <div className="w-full max-w-[360px] md:max-w-96 xl:max-w-[530px] bg-white rounded-xl lg:rounded-2xl 2xl:rounded-[20px] p-3.5 md:p-5 lg:p-7 my-auto ">
        <h4 className="text24 text-g1 font-semibold mb-3.5 lg:mb-5 xl:mb-7">Vendor Login</h4>
        <div className="flex items-center">
          <div className="w-1/2 cursor-pointer" onClick={() => setIsViaUserName(true)}>
            <div className={`py-2.5 px-2 ${isViaUserName ? "border-b-4 border-primary" : "border-b border-l2"}`}>
              <span className="block text-14 font-semibold text-g1 text-center">Login Via Username</span>
            </div>
          </div>
          <div className="w-1/2 cursor-pointer" onClick={() => setIsViaUserName(false)}>
            <div className={`py-2.5 px-2 ${!isViaUserName ? "border-b-4 border-primary" : "border-b border-l2"}`}>
              <span className="block text-14 font-semibold text-g1 text-center">Login Via OTP</span>
            </div>
          </div>
        </div>
        {
          isViaUserName ? <LoginViaUserName /> : <LoginViaOtp />
        }
        <div className="space-y-2.5 mt-3.5 lg:mt-5 xl:mt-7">
          <span className="text-14 font-semibold text-g7 block text-center">Don't have an account?</span>
          <Link to="/register" className="block text-14 font-semibold text-primary text-center">Register</Link>
        </div>
      </div>
    </>
  )
}

export default Login