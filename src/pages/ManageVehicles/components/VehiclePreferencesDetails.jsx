import React from 'react'

const VehiclePreferencesDetails = () => {
    return (
        <>
            <div className="bg-white p-8 rounded-xl md:rounded-2xl lg:rounded-3xl">
                <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-6">Vehicle Information</h5>
                <div className="flex items-start justify-between flex-wrap -mx-1.5 xl:-mx-2.5">
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/4 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Sourcing</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Owned vehicle</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/4 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Pet Friendly</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Yes</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/4 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Luggage Carrier</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">No</span>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/4 p-1.5 xl:p-2.5">
                        <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Working Rear Seat Belts</span>
                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">No</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default VehiclePreferencesDetails