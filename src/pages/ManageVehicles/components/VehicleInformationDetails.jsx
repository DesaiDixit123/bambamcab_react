import React from 'react'
import { assets } from '../../../assets/images/assets'

const VehicleInformationDetails = () => {
    return (
        <>
            <div className="bg-white p-8 rounded-xl md:rounded-2xl lg:rounded-3xl">
                <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-6">Vehicle Information</h5>
                <div className="flex items-start justify-between flex-wrap -mx-1.5 xl:-mx-2.5">
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Brand</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Ertiga</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Vehicle Type</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Sedan</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Vehicle Number</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">GJ05CF4902</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Fuel Type</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">PETROL/CNG</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Vehicle Make</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">2024</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/6 p-1.5 xl:p-2.5">
                        <div className="w-28 xl:w-[150px] rounded-lg lg:rounded-xl 2xl:rounded-2xl overflow-hidden ">
                            <img src={assets.car} alt="" className='w-full h-full object-cover' />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default VehicleInformationDetails