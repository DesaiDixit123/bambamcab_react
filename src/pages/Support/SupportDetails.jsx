import React from 'react'
import Header from '../../components/Header'
import { Link } from 'react-router-dom'

const SupportDetails = () => {
    return (
        <>
            <Header name={"Support"} />
            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="flex items-center justify-between">
                    <Link to={"../support"} className="btn_primary flex items-center w-auto space-x-2">
                        <span className="icon-left text-[20px] xl:text-[24px]"></span>
                        <span>Back</span>
                    </Link>
                </div>
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <div className="rounded-xl bg-[#FFF9EF] px-7 py-6">
                        <div className=" flex items-center justify-between flex-wrap -mx-1.5 xl:-mx-2.5">
                            <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Booking ID</span>
                                <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">#BBM00123456</span>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Ticket Status</span>
                                <span className='allocate rounded-lg py-1 md:py-1.5 px-2 md:px-3'>Completed</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                        <div>
                            <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Ticket Category & Description </span>
                            <span className='text-14 md:text-16 3xl:text-20 font-semibold text-g1 whitespace-nowrap'>Booking Issue</span>
                            <p className='text-12 md:text-14 3xl:text-16 font-normal text-g1 whitespace-nowrap'>My booking ID BBM12456 was automatically cancelled just an hour before the trip, even though everything was confirmed. I need help understanding why this happened.</p>
                        </div>
                    </div>
                    <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                        <div>
                            <span className='text-14 md:text-16 3xl:text-20 font-semibold text-primary whitespace-nowrap'>🎧 Support Response</span>
                            <p className='text-12 md:text-14 3xl:text-16 font-normal text-g1'>"Hi Riya, thank you for reaching out. We've confirmed that your payment was received. Your booking is now confirmed and your driver details have been sent via SMS and email. Apologies for the delay!"</p>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default SupportDetails