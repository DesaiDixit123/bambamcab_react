import Rating from '@mui/material/Rating'
import React from 'react'

const RatingPopup = () => {
    return (
        <>
            <div className="w-[280px] space-y-2">
                <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-g1">Reviews And Rating</h5>
                <div className="flex items-center space-x-2 border-b border-l2">
                    <span className='text-g1 text-[60px] font-semibold'>4.7</span>
                    <div>
                        <Rating name="read-only" value={4} readOnly />
                        <span className='block text-18 font-semibold text-green'>Excellent</span>
                    </div>
                </div>
                <div className="space-y-2">
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className='text-14 font-normal text-g7'>How was your trip Experience?</span>
                            <span className='text-18 font-semibold text-g1'>4.1</span>
                        </div>
                        <div className='w-full h-2 rounded-full bg-[#D9D9D9]'>
                            <span className='bg-[#12724A] w-full block h-full rounded-full'></span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className='text-14 font-normal text-g7'>Driver Behavior</span>
                            <span className='text-18 font-semibold text-g1'>3.5</span>
                        </div>
                        <div className='w-full h-2 rounded-full bg-[#D9D9D9]'>
                            <span className='bg-[#FEBC2F] w-3/4 block h-full rounded-full'></span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className='text-14 font-normal text-g7'>Vehicle Cleanliness</span>
                            <span className='text-18 font-semibold text-g1'>3.0</span>
                        </div>
                        <div className='w-full h-2 rounded-full bg-[#D9D9D9]'>
                            <span className='bg-[#0088FF] w-1/2 block h-full rounded-full'></span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className='text-14 font-normal text-g7'>Punctuality</span>
                            <span className='text-18 font-semibold text-g1'>2.3</span>
                        </div>
                        <div className='w-full h-2 rounded-full bg-[#D9D9D9]'>
                            <span className='bg-[#FF8D28] w-1/4 block h-full rounded-full'></span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className='text-14 font-normal text-g7'>How was your trip Experience?</span>
                            <span className='text-18 font-semibold text-g1'>0</span>
                        </div>
                        <div className='w-full h-2 rounded-full bg-[#D9D9D9]'>
                            <span className='bg-[#FF383C] w-[5%] block h-full rounded-full'></span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default RatingPopup
