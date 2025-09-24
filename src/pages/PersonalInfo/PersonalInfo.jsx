import React from 'react'
import Header from '../../components/Header'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/images/assets'

const PersonalInfo = () => {
    return (
        <>
            <Header name={"Personal Information"} />
            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="flex items-center justify-between">
                    <Link to={"../bambam-hub"} className="btn_primary flex items-center w-auto space-x-2">
                        <span className="icon-left text-[20px] xl:text-[24px]"></span>
                        <span>Back</span>
                    </Link>
                </div>
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <div className="flex flex-wrap items-start -mx-2 xl:-mx-3 p-2 xl:p-3 space-y-4 xl:space-y-6">
                        <div className="w-full">
                            <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                                <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-4">Company Information</h5>
                                <div className="flex flex-wrap -mx-1.5 xl:-mx-2.5">
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/5 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Profile Photo</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap flex items-center space-x-2"><img src={assets.userDefaultImg} alt="user" className='w-10 h-10' /> </p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/5 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Company Name</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Company Name</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/5 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Owner Name</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Dharmendrasinh Atesinh Thakor</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/5 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Mobile No.</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">+91 9817654321</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/5 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Email</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">ashabenthakor@gmail.com</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/5 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Address</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Ahmadabad, India</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/5 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Fleet Size</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">120</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/5 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">User Name</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">User Name</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/5 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Password</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Car01234</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full">
                            <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                                <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-4">Bank Details</h5>
                                <div className="flex flex-wrap -mx-1.5 xl:-mx-2.5">
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Bank Name</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Central Bank of India</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Account Holder Name</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Dharmendrasinh Atesinh Thakor</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Account Number</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">59982208</p>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">IFSC Code</span>
                                        <p className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">CBIN09876</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full">
                            <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                                <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-4">Document Details</h5>
                                <div className="flex flex-wrap -mx-1.5 xl:-mx-2.5">
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Business License</span>
                                        <div className="max-w-32 lg:max-w-40 2xl:max-w-56 3xl:max-w-[300px] rounded-3xl relative">
                                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 cursor-pointer">
                                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                                            </div>
                                            <img src={assets.pan_card} className="w-full h-full object-cover" alt="business_license" />
                                        </div>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Aadhaar / PAN Card</span>
                                        <div className="max-w-32 lg:max-w-40 2xl:max-w-56 3xl:max-w-[300px] rounded-3xl relative">
                                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 cursor-pointer">
                                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                                            </div>
                                            <img src={assets.pan_card} className="w-full h-full object-cover" alt="business_license" />
                                        </div>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">GST Certificate</span>
                                        <div className="max-w-32 lg:max-w-40 2xl:max-w-56 3xl:max-w-[300px] rounded-3xl relative">
                                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 cursor-pointer">
                                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                                            </div>
                                            <img src={assets.pan_card} className="w-full h-full object-cover" alt="business_license" />
                                        </div>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Electricity Bill</span>
                                        <div className="max-w-32 lg:max-w-40 2xl:max-w-56 3xl:max-w-[300px] rounded-3xl relative">
                                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 cursor-pointer">
                                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                                            </div>
                                            <img src={assets.pan_card} className="w-full h-full object-cover" alt="business_license" />
                                        </div>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Visiting Card</span>
                                        <div className="max-w-32 lg:max-w-40 2xl:max-w-56 3xl:max-w-[300px] rounded-3xl relative">
                                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 cursor-pointer">
                                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                                            </div>
                                            <img src={assets.pan_card} className="w-full h-full object-cover" alt="business_license" />
                                        </div>
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 p-1.5 xl:p-2.5">
                                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Office Photo</span>
                                        <div className="max-w-32 lg:max-w-40 2xl:max-w-56 3xl:max-w-[300px] rounded-3xl relative">
                                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 cursor-pointer">
                                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                                            </div>
                                            <img src={assets.pan_card} className="w-full h-full object-cover" alt="business_license" />
                                        </div>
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

export default PersonalInfo