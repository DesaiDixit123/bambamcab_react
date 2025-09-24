import React from 'react'
import { assets } from '../../../assets/images/assets'

const CashBookingPaymentConfirm = ({ isClose }) => {
    return (
        <>
            <div className="fixed inset-0 w-full backdrop-blur bg-[#00114A]/30 overflow-hidden overflow-y-auto py-8 2xl:py-20 px-6 z-50 flex items-center justify-center ">
                <div className="w-full max-w-[450px] lg:max-w-[800px] py-4 xl:py-5 2xl:py-6 px-5 bg-white rounded-xl xl:rounded-2xl 2xl:rounded-[20px] mb-auto relative">
                    <div className="absolute right-7 top-7 cursor-pointer w-6 h-6 lg:w-8 lg:h-8 rounded-md lg:rounded-xl flex items-center justify-center z-10" onClick={isClose}>
                        <span className="icon-close_fill text-[24px] text-[#B01212] cursor-pointer" onClick={isClose}></span>
                    </div>
                    <div className="w-full max-w-[600px] mx-auto relative z-10">
                        <div className="text-center mt-6 md:mt-8 lg:mt-10">
                            <img src={assets.CashBooking} className="mx-auto max-w-52 lg:max-w-full" alt="logout" />
                            <h5 className="text-20 lg:text-24 xl:text-30 text-g1 font-bold mt-5 lg:mt-7 xl:mt-9">Bam Bam Commission <span className='text-green'>₹300</span></h5>
                            <p className="text-14 md:text-16 lg:text-18 font-light text-g5 mt-2.5 md:mt-3 lg:mt-4 mx-auto">To confirm this ride, please pay the BamBam commission fee. Once the payment
                                is complete, you can proceed to manage and fulfill this booking.</p>
                        </div>
                        <div className="mt-4 md:mt-6 lg:mt-8 text-center">
                            <button className="btn_primary w-auto">Pay Now & Confirm</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CashBookingPaymentConfirm