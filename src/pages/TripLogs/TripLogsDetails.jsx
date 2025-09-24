import React, { useState } from 'react'
import Header from '../../components/Header'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/images/assets'
import CancellationReason from './Components/CancellationReason'

const TripLogsDetails = () => {
    const [isCancelTrip, setIsCancelTrip] = useState(false)
    return (
        <>
            <Header name={"Bambam Hub"} />
            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="flex items-center justify-between">
                    <Link to={-1} className="btn_primary flex items-center w-auto space-x-2">
                        <span className="icon-left text-[20px] xl:text-[24px]"></span>
                        <span>Back</span>
                    </Link>
                    <span className='text-primary underline text-14 md:text-16 font-semibold cursor-pointer' onClick={() => setIsCancelTrip(true)}>Cancel Trip</span>
                </div>
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <div className="rounded-xl bg-[#FFF9EF] px-7 py-6">
                        <div className=" flex items-center justify-between flex-wrap -mx-1.5 xl:-mx-2.5">
                            <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Booking ID</span>
                                <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">#BBM00123456</span>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Booking Date</span>
                                <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">04/06/2025</span>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Booking Type</span>
                                <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Oneway</span>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Pickup Date & Time</span>
                                <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">25-04-2025 / 04:00PM</span>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Return Date & Time</span>
                                <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">25-04-2025 / 04:00PM</span>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Trip Status</span>
                                <span className='allocate rounded-lg py-1 md:py-1.5 px-2 md:px-3'>Completed</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-start -mx-2 xl:-mx-3 ">
                        <div className="w-full 2xl:w-[750px] 3xl:w-[1000px] p-2 xl:p-3 space-y-4 xl:space-y-6">
                            <div className="w-full">
                                <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                                    <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-6">Trip Details</h5>
                                    <span className="block text-14 font-normal text-g6 mb-1.5 sm:mb-2">One Way</span>
                                    <div className="flex items-center space-x-2.5 md:space-x-4">
                                        <span className="inline-block text-14 sm:text-16 md:text-18 lg:text-20 xl:text-24 font-bold text-g1">Surat, Gujarat</span>
                                        <span className="icon-arrow-right text-[18px] md:text-[20px] lg:text-[24px] text-g1"></span>
                                        <span className="inline-block text-14 sm:text-16 md:text-18 lg:text-20 xl:text-24 font-bold text-g1">Bangalore, Karnataka</span>
                                    </div>
                                    <div className="flex items-center -mx-2 mt-1.5">
                                        <div className="w-auto p-2">
                                            <div className="flex items-center space-x-2">
                                                <span className="icon-calendar text-[18px] lg:text-[20px] text-primary"></span>
                                                <span className="inline-block text-14 md:text-16 font-normal text-g6">25-04-2025</span>
                                            </div>
                                        </div>
                                        <div className="w-auto p-2">
                                            <div className="flex items-center space-x-2">
                                                <span className="icon-clock text-[18px] lg:text-[20px] text-primary"></span>
                                                <span className="inline-block text-14 md:text-16 font-normal text-g6">04:00 PM</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full">
                                <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                                    <div className="flex flex-wrap items-start justify-between">
                                        <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-6">Car Details</h5>
                                    </div>
                                    <div className="flex flex-wrap">
                                        <div className="w-full md:w-8/12 order-2 md:order-1">
                                            <h5 className="text-16 lg:text-18 font-bold text-g1">New MG ZS</h5>
                                            <span className="block text-14 font-normal text-g6 mt-1">SUV</span>
                                            <div className="flex flex-wrap items-center -mx-1.5 md:-mx-2">
                                                <div className="w-auto p-1.5 md:p-2">
                                                    <div className="flex items-center space-x-2">
                                                        <span className="icon-gas-station text-[18px] lg:text-[20px] text-primary"></span>
                                                        <span className="inline-block text-14 md:text-16 font-normal text-g6">Diesel</span>
                                                    </div>
                                                </div>
                                                <div className="w-auto p-1.5 md:p-2">
                                                    <div className="flex items-center space-x-2">
                                                        <span className="icon-car text-[18px] lg:text-[20px] text-primary"></span>
                                                        <span className="inline-block text-14 md:text-16 font-normal text-g6">Manual</span>
                                                    </div>
                                                </div>
                                                <div className="w-auto p-1.5 md:p-2">
                                                    <div className="flex items-center space-x-2">
                                                        <span className="icon-car-seat text-[18px] lg:text-[20px] text-primary"></span>
                                                        <span className="inline-block text-14 md:text-16 font-normal text-g6">5 seats</span>
                                                    </div>
                                                </div>
                                                <div className="w-auto p-1.5 md:p-2">
                                                    <div className="flex items-center space-x-2">
                                                        <span className="icon-gas-station text-[18px] lg:text-[20px] text-primary"></span>
                                                        <span className="inline-block text-14 md:text-16 font-normal text-g6">Air Conditioning</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="w-full md:w-4/12 order-1 md:order-2">
                                            <img src={assets.car} className="mx-auto md:m-0 md:ml-auto" alt="car2" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full">
                                <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                                    <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-4">Traveler Details</h5>
                                    <div className="flex flex-wrap -mx-1.5 xl:-mx-2.5">
                                        <div className="w-full xs:w-1/2 md:w-1/3 xl:w-auto p-1.5 xl:p-2.5">
                                            <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Customer Name</span>
                                            <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap flex items-center space-x-2"><img src={assets.userDefaultImg} alt="user" className='w-6 h-6' /> <span>John Doe</span></p>
                                        </div>
                                        <div className="w-full xs:w-1/2 md:w-1/3 xl:w-auto p-1.5 xl:p-2.5">
                                            <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Mobile No.</span>
                                            <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">+91 9817654321</p>
                                        </div>
                                        <div className="w-full xs:w-1/2 md:w-1/3 xl:w-auto p-1.5 xl:p-2.5">
                                            <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Email</span>
                                            <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">25-04-2025 / 04:00PM</p>
                                        </div>
                                        <div className="flex flex-wrap">
                                            <div className="w-full md:w-1/2 p-1.5 xl:p-2.5">
                                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Pickup Address</span>
                                                <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-wrap">The Junomoneto tower, Adajan Rto 398765</p>
                                            </div>
                                            <div className="w-full md:w-1/2 p-1.5 xl:p-2.5">
                                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Drop Address</span>
                                                <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-wrap">The Junomoneto tower, Adajan Rto 398765</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full">
                                <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                                    <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-4">Driver Details</h5>
                                    <div className="flex flex-wrap -mx-1.5 xl:-mx-2.5">
                                        <div className="w-full xs:w-1/2 xl:w-auto p-1.5 xl:p-2.5">
                                            <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Driver Name</span>
                                            <p className="text-12 sm:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap flex items-center space-x-2"><img src={assets.userDefaultImg} alt="user" className='w-6 h-6' /> <span>Dharmendrasinh Atesinh Thakor</span></p>
                                        </div>
                                        <div className="w-full sm:w-1/2 xl:w-auto p-1.5 xl:p-2.5">
                                            <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Mobile No.</span>
                                            <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">+91 9817654321</p>
                                        </div>
                                        <div className="w-full p-1.5 xl:p-2.5">
                                            <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Pickup Address</span>
                                            <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-wrap">The Junomoneto tower, Adajan Rto 398765</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full 2xl:w-[calc(100%-750px)] 3xl:w-[calc(100%-1000px)] p-2 xl:p-3 space-y-4 xl:space-y-6">
                            <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                                <div>
                                    <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-6">Fare Summary</h5>
                                    <div className="space-y-2 md:space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="inline-block text-14 md:text-16 font-normal text-g6">Base Fare</span>
                                            <span className="inline-block text-14 md:text-16 font-semibold text-g1">₹3000</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="inline-block text-14 md:text-16 font-normal text-g6">GST</span>
                                            <span className="inline-block text-14 md:text-16 font-semibold text-g1">₹125</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="inline-block text-14 md:text-16 font-normal text-g6">Special Services</span>
                                            <span className="inline-block text-14 md:text-16 font-semibold text-g1">₹100</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="inline-block text-14 md:text-16 font-normal text-g6">Coupon (FIRST RIDE)</span>
                                            <span className="inline-block text-14 md:text-16 font-semibold text-[#12724A]">-₹200</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between mt-4 lg:mt-6 border-t border-l2">
                                        <span className="inline-block text-14 md:text-16 font-normal text-g6 mt-4 lg:mt-6">Total Fare</span>
                                        <span className="inline-block text-14 md:text-16 font-semibold text-[#12724A] mt-4 lg:mt-6">₹3000</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                                <div>
                                    <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-6">Trip Payment Summary</h5>
                                    <div className="space-y-2 md:space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="inline-block text-14 md:text-16 font-normal text-g6">Total Fare</span>
                                            <span className="inline-block text-14 md:text-16 font-semibold text-g1">₹3000</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="inline-block text-14 md:text-16 font-normal text-g6">Advance Paid</span>
                                            <span className="inline-block text-14 md:text-16 font-semibold text-g1">(50%)₹3000</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="inline-block text-14 md:text-16 font-normal text-g6">Amount Collect From User</span>
                                            <span className="inline-block text-14 md:text-16 font-semibold text-red-500">₹100</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="inline-block text-14 md:text-16 font-normal text-g6">Bam Bam Commission</span>
                                            <span className="inline-block text-14 md:text-16 font-semibold text-[#12724A]">-₹200</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between mt-4 lg:mt-6 border-t border-l2">
                                        <span className="inline-block text-14 md:text-16 font-normal text-g6 mt-4 lg:mt-6">Final Vendor Amount</span>
                                        <span className="inline-block text-14 md:text-16 font-semibold text-[#12724A] mt-4 lg:mt-6">₹3000</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isCancelTrip && <CancellationReason isClose={()=> setIsCancelTrip(false)} />}
        </>
    )
}

export default TripLogsDetails