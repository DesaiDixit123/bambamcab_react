import React from 'react'
import { assets } from '../../../assets/images/assets'

const VehicleDocumentsDetails = () => {
    return (
        <>
            <div className="bg-white p-8 rounded-xl md:rounded-2xl lg:rounded-3xl">
                <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-6">Vehicle Documents</h5>
                <div className="flex items-start justify-between flex-wrap -mx-1.5 xl:-mx-2.5">
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Insurance Expiry</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">14-06-2025</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Fitness Expiry</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">14-06-2025</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Permit Expiry</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">14-06-025</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Permit Type</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">State</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Register Date</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">20-05-2025</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Insurance Document</span>
                        <div className="w-28 lg:w-32 xl:w-44 2xl:w-52 3xl:w-[221px] h-32 lg:h-44 xl:h-56 2xl:h-64 3xl:h-[300px] rounded-3xl relative">
                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                            </div>
                            <img src={assets.puc} className="w-full h-full object-cover" alt="Insurance" />
                        </div>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Fitness Document</span>
                        <div className="w-28 lg:w-32 xl:w-44 2xl:w-52 3xl:w-[221px] h-32 lg:h-44 xl:h-56 2xl:h-64 3xl:h-[300px] rounded-3xl relative">
                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                            </div>
                            <img src={assets.puc} className="w-full h-full object-cover" alt="Fitness" />
                        </div>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Permit Document</span>
                        <div className="w-28 lg:w-32 xl:w-44 2xl:w-52 3xl:w-[221px] h-32 lg:h-44 xl:h-56 2xl:h-64 3xl:h-[300px] rounded-3xl relative">
                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                            </div>
                            <img src={assets.puc} className="w-full h-full object-cover" alt="Permit" />
                        </div>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">PUC</span>
                        <div className="w-28 lg:w-32 xl:w-44 2xl:w-52 3xl:w-[221px] h-32 lg:h-44 xl:h-56 2xl:h-64 3xl:h-[300px] rounded-3xl relative">
                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                            </div>
                            <img src={assets.puc} className="w-full h-full object-cover" alt="puc" />
                        </div>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">RC Image</span>
                        <div className="w-28 lg:w-32 xl:w-44 2xl:w-52 3xl:w-[221px] h-32 lg:h-44 xl:h-56 2xl:h-64 3xl:h-[300px] rounded-3xl relative">
                            <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
                                <span className="icon-eye text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span>
                            </div>
                            <img src={assets.puc} className="w-full h-full object-cover" alt="RC" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default VehicleDocumentsDetails