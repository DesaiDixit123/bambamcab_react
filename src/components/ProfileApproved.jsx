import React from 'react'
import { assets } from '../assets/images/assets'
import { Link } from 'react-router-dom'

const ProfileApproved = ({ onClose }) => {
    return (
        <>
            <div className="fixed h-screen inset-0 bg-[#0B1727]/30 backdrop-blur-sm py-24 px-8 z-50 flex items-center justify-center overflow-y-auto">
                <div className="bg-white w-full max-w-[700px] rounded-xl lg:rounded-2xl 2xl:rounded-[30px] px-5 lg:px-7 xl:px-9 py-3.5 lg:py-5 xl:py-7 mb-auto">
                    <div className="flex items-center justify-between mb-3.5 lg:mb-5">
                        <span className="icon-close_fill text-[24px] text-[#B01212] cursor-pointer ml-auto" onClick={onClose}></span>
                    </div>
                    <div className="flex items-center">
                        <img src={assets.profile_approved} alt="Review Account" className='mx-auto' />
                    </div>
                    <div className="space-y-2 my-3.5 lg:my-5 xl:my-7 flex flex-col items-center">
                        <h4 className="text24 text-g1 font-semibold text-center">Your Profile Has Been Approved!</h4>
                        <span className="max-w-[550px] text-14 font-normal text-g7 block text-center">Congratulations! Your account has been successfully verified. You can now start accepting rides & managing bookings.</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProfileApproved