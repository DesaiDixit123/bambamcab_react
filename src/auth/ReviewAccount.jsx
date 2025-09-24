import React from 'react'
import { assets } from '../assets/images/assets'
import { Link } from 'react-router-dom'

const ReviewAccount = () => {
    return (
        <>
            <div className="w-full max-w-[360px] md:max-w-[550px] xl:max-w-[670px] my-auto space-y-4">
                <div className="flex items-center">
                    <Link to={"/"} className="btn_primary flex items-center w-auto space-x-2">
                        <span className="icon-left text-[20px] xl:text-[24px]"></span>
                        <span>Back</span>
                    </Link>
                </div>

                <div className="bg-white rounded-xl lg:rounded-2xl 2xl:rounded-[20px] p-3.5 md:p-5 lg:p-7 ">
                    <div className="flex items-center">
                        <img src={assets.reviewAccount} alt="Review Account" className='mx-auto' />
                    </div>
                    <div className="space-y-2 mt-3.5 lg:mt-5 xl:mt-7 flex flex-col items-center">
                        <h4 className="text24 text-g1 font-semibold text-center">We’re Currently Reviewing Your Account.</h4>
                        <span className="max-w-96 text-14 font-normal text-g7 block text-center">Your account is in under review when it it verified we will notify you.</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ReviewAccount