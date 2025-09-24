import React from 'react'

const TopUpWallet = ({ isClose }) => {
    return (
        <>
            <div className="fixed inset-0 w-full backdrop-blur bg-[#00114A]/30 overflow-hidden overflow-y-auto py-8 2xl:py-20 px-6 z-50 flex items-center justify-center ">
                <div className="w-full max-w-[450px] lg:max-w-[540px] py-4 xl:py-5 2xl:py-6 px-5 bg-white rounded-xl xl:rounded-2xl 2xl:rounded-[20px] mb-auto relative">
                    <div className="flex items-center justify-between mb-3.5 lg:mb-5">
                        <h2 className="text-g1 text24 font-semibold">Top Up wallet</h2>
                        <span className="icon-close_fill text-[24px] text-[#B01212] cursor-pointer" onClick={isClose}></span>
                    </div>
                    <div className="w-full mx-auto relative space-y-4 md:space-y-6 lg:space-y-8 z-10">

                        <div className="space-y-4">
                            <div className="flex flex-wrap -mx-2">
                                <div className="w-1/4 p-2"><div className="input text-center font-semibold rounded-full">₹500</div></div>
                                <div className="w-1/4 p-2"><div className="input text-center font-semibold rounded-full">₹1,000</div></div>
                                <div className="w-1/4 p-2"><div className="input text-center font-semibold rounded-full">₹2,000</div></div>
                                <div className="w-1/4 p-2"><div className="input text-center font-semibold rounded-full">₹5,000</div></div>
                            </div>

                            <div className='relative'>
                                <label className="label">What is your issue about? <span className="text-[#FF3B30]">*</span></label>
                                <input type="text" placeholder='₹' className='input' />
                            </div>
                        </div>

                        <div className="text-center">
                            <button className="btn_primary w-auto">Proceed to Pay</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default TopUpWallet