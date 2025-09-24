import React, { useRef } from 'react'
import Header from '../../components/Header'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/images/assets'
import { Rating } from '@mui/material'
import { OverlayPanel } from 'primereact/overlaypanel'
import RatingPopup from './Components/RatingPopup'

const RideReviewsDetails = () => {
    const op = useRef(null);

    return (
        <>
            <Header name={"Bambam Hub"} />
            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="flex items-center justify-between">
                    <Link to={"../ride-reviews"} className="btn_primary flex items-center w-auto space-x-2">
                        <span className="icon-left text-[20px] xl:text-[24px]"></span>
                        <span>Back</span>
                    </Link>
                </div>
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">

                    <div className="bg-l4 rounded-xl py-3.5 lg:py-5 xl:py-6 px-4 lg:px-5 xl:px-7">
                        <h6 className="text-16 xl:text-20 font-bold text-primary mb-2.5 xl:mb-4">Reviewer Details</h6>
                        <div className="flex flex-wrap items-center -mx-2 xl:-mx-3">
                            <div className="w-full xs:w-1/2 xl:w-5/12 2xl:w-[30%] p-2 xl:p-3">
                                <span className="block text-12 md:text-14 font-semibold text-g7 mb-1 2xl:mb-2.5">Customer Name</span>
                                <div className="flex items-center space-x-1.5 2xl:space-x-2.5">
                                    <div>
                                        <div className="w-5 2xl:w-7 h-5 2xl:h-7 rounded-full overflow-hidden">
                                            <img src={assets.profile} className="w-full h-full object-cover" alt="profile" />
                                        </div>
                                    </div>
                                    <h5 className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1">Dharmendrasinh Atesinh Thakor</h5>
                                </div>
                            </div>
                            <div className="w-1/2 xl:w-3/12 2xl:w-[16%] p-2 xl:p-3">
                                <span className="block text-12 md:text-14 font-semibold text-g7 mb-1 2xl:mb-2.5">Review Date</span>
                                <h5 className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">20-05-2025</h5>
                            </div>
                            <div className="w-full xs:w-1/2 xl:w-4/12 2xl:w-[27%] p-2 xl:p-3">
                                <span className="block text-12 md:text-14 font-semibold text-g7 mb-1 2xl:mb-2.5">Ratings</span>
                                <div className="flex items-center space-x-4">
                                    <Rating value={3} readOnly size="large" /><span className='icon-info text-20 text-g7 ml-2' onClick={(e) => op.current.toggle(e)}></span> <OverlayPanel ref={op}><RatingPopup /></OverlayPanel>
                                </div>
                            </div>
                            <div className="w-full p-2 xl:p-3">
                                <span className="block text-12 md:text-14 font-semibold text-g7 mb-1 2xl:mb-2.5">Review Description</span>
                                <h5 className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">Excellent</h5>
                                <p className="text-14 lg:text-16 font-medium text-g1 max-w-[1304px]">Driver John was punctual, polite, and drove very safely throughout the trip. The car was clean and well-maintained. He even helped with luggage and made sure I reached on time. Highly recommended!”</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-l4 rounded-xl py-3.5 lg:py-5 xl:py-6 px-4 lg:px-5 xl:px-7 space-y-2.5 lg:space-y-4">
                        <h6 className="text-16 xl:text-20 font-bold text-primary mb-2.5 xl:mb-4">Booking Details</h6>
                        <div className="flex flex-wrap 2xl:justify-between -mx-1.5 xl:-mx-2.5">
                            <div className="w-1/2 md:w-1/3 lg:w-1/3 xl:w-auto 2xl:w-auto 3xl:w-[11%] p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Booking ID</span>
                                <h5 className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">#BBM00123456</h5>
                            </div>
                            <div className="w-1/2 md:w-1/3 lg:w-1/3 xl:w-auto 3xl:w-[9%] p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Booking Date</span>
                                <h5 className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">04/06/2025</h5>
                            </div>
                            <div className="w-1/2 md:w-1/3 lg:w-1/3 xl:w-auto 3xl:w-[9%] p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Booking Type</span>
                                <h5 className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Oneway</h5>
                            </div>
                            <div className="md:w-8/12 xl:w-4/12 2xl:w-auto 3xl:w-[25%] p-1.5 xl:p-2.5">
                                <div className="flex items-center">
                                    <div className="w-3/12 xl:w-1/2">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Pickup</span>
                                    </div>
                                    <div className="w-3/12 xl:w-1/2">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Drop-off</span>
                                    </div>
                                </div>
                                <div className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 flex">
                                    <div className="w-3/12 xl:w-1/2">
                                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1">Surat, Gujarat →</span>
                                    </div>
                                    <div className="w-3/12 xl:w-1/2">
                                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1">Bangalore, Karnataka</span>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 xl:w-auto 3xl:w-[15%] p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Pickup Date &amp; Time</span>
                                <h5 className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">25-04-2025 / 04:00PM</h5>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 xl:w-auto 3xl:w-[15%] p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Return Date &amp; Time</span>
                                <h5 className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">25-04-2025 / 04:00PM</h5>
                            </div>

                            <div className="w-1/2 md:w-1/3 lg:w-1/3 xl:w-auto 3xl:w-[10%] p-1.5 xl:p-2.5">
                                <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Status</span>
                                <h5 className="allocate py-1 md:py-1.5 px-2 md:px-3">Completed</h5>
                            </div>
                        </div>
                        <div>
                            <div className="flex flex-wrap items-stretch -mx-2 2xl:-mx-3.5">
                                <div className="w-full sm:w-1/2 2xl:w-1/3 p-2 2xl:p-3.5">
                                    <div className="bg-white rounded-2xl xl:rounded-[20px] p-4 lg:p-6 h-full">
                                        <img src={assets.car} className="mx-auto" alt="car" />
                                        <div className="w-full max-w-56 mt-3 lg:mt-5 xl:mt-7">
                                            <div className="flex items-center justify-between -mx-1.5">
                                                <div className="w-auto p-1.5">
                                                    <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Car Name</span>
                                                    <h5 className="text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">New MG ZS </h5>
                                                </div>
                                                <div className="w-auto p-1.5">
                                                    <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Car Type</span>
                                                    <h5 className="text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">SUV</h5>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap items-center -mx-2">
                                            <div className="flex items-center p-2">
                                                <span className="icon-gas-station text-[18px] xl:text-[20px] text-primary"></span>
                                                <span className="text-14 font-normal text-g7">Diesel</span>
                                            </div>
                                            <div className="flex items-center p-2">
                                                <span className="icon-car text-[18px] xl:text-[20px] text-primary"></span>
                                                <span className="text-14 font-normal text-g7">Manual</span>
                                            </div>
                                            <div className="flex items-center p-2">
                                                <span className="icon-car-seat text-[18px] xl:text-[20px] text-primary"></span>
                                                <span className="text-14 font-normal text-g7">5 seats</span>
                                            </div>
                                            <div className="flex items-center p-2">
                                                <span className="icon-car-seat text-[18px] xl:text-[20px] text-primary"></span>
                                                <span className="text-14 font-normal text-g7">Air Conditioning</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full sm:w-1/2 2xl:w-1/3 p-2 2xl:p-3.5">
                                    <div className="bg-white rounded-2xl xl:rounded-[20px] p-4 lg:p-6 h-full">
                                        <h5 className="text-14 lg:text-16 font-semibold text-primary mb-2.5 lg:mb-4">Driver Details</h5>
                                        <div className="w-full max-w-[294px]">
                                            <div className="flex flex-wrap items-center justify-between -mx-1.5">
                                                <div className="w-auto p-1.5">
                                                    <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Driver Name</span>
                                                    <div className="flex items-center space-x-1.5 2xl:space-x-2.5">
                                                        <div>
                                                            <div className="w-4 2xl:w-6 h-4 2xl:h-6 rounded-full overflow-hidden">
                                                                <img src={assets.profile} className="w-full h-full object-cover" alt="profile" />
                                                            </div>
                                                        </div>
                                                        <h5 className="text-14 lg:text-16 font-semibold text-g1 whitespace-nowrap">John Doe</h5>
                                                    </div>
                                                </div>
                                                <div className="w-auto p-1.5">
                                                    <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Mobile No.</span>
                                                    <h5 className="text-14 lg:text-16 font-semibold text-g1 whitespace-nowrap">+91 9817654321</h5>
                                                </div>
                                                <div className="w-full p-1.5">
                                                    <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Driver Address</span>
                                                    <h5 className="text-14 lg:text-16 font-semibold text-g1 ">D2, Rajhansh Banglows, Adajan Rto 398765, Surat Gujarat.</h5>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full sm:w-1/2 2xl:w-1/3 p-2 2xl:p-3.5">
                                    <div className="bg-white rounded-2xl xl:rounded-[20px] p-4 lg:p-6 h-full">
                                        <h5 className="text-14 lg:text-16 font-semibold text-primary mb-2.5 lg:mb-4">Fare Summary</h5>
                                        <ul className="space-y-1.5 lg:space-y-2">
                                            <li className="flex items-center justify-between">
                                                <span className="inline-block text-14 font-normal text-g7">Base Fare</span>
                                                <span className="inline-block text-16 font-semibold text-g1">₹3000</span>
                                            </li>
                                            <li className="flex items-center justify-between">
                                                <span className="inline-block text-14 font-normal text-g7">Taxes &amp; Fees</span>
                                                <span className="inline-block text-16 font-semibold text-g1">₹125</span>
                                            </li>
                                            <li className="flex items-center justify-between">
                                                <span className="inline-block text-14 font-normal text-g7">Other Charges</span>
                                                <span className="inline-block text-16 font-semibold text-g1">₹100</span>
                                            </li>
                                            <li className="flex items-center justify-between">
                                                <span className="inline-block text-14 font-normal text-g7">Coupon (FIRST RIDE)</span>
                                                <span className="inline-block text-16 font-semibold text-g1">-₹200</span>
                                            </li>
                                        </ul>
                                        <li className="flex items-center justify-between border-t border-dashed boredr-l1 mt-4">
                                            <span className="inline-block text-14 font-normal text-g7 mt-2.5">Base Fare</span>
                                            <span className="inline-block text-16 font-semibold text-[#12724A] mt-2.5">₹3000</span>
                                        </li>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default RideReviewsDetails