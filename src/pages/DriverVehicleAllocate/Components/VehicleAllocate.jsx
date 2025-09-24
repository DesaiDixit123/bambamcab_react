import React, { useState } from 'react'
import Header from '../../../components/Header'
import CustomTable from '../../../components/CustomTable'
import moment from 'moment'
import { assets } from '../../../assets/images/assets'
import { Link, useNavigate, useParams } from 'react-router-dom'

const VehicleAllocate = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const [search, setSearch] = useState()
    const columns = [
        { key: "registerDate", label: "Register Date", renderCell: (key, row) => moment(row.registerDate).format("DD/MM/YYYY") },
        {
            key: "vehicleImage", label: "Vehicle Image", renderCell: (key, row) => (<img src={assets.car} className="w-24" alt="profile" />)
        },
        { key: "brand", label: "Brand", renderCell: (key, row) => row.brand || "-" },
        { key: "vehicleType", label: "Vehicle Type", renderCell: (key, row) => row.vehicleType || "-" },
        { key: "vehicleNumber", label: "Vehicle Number", renderCell: (key, row) => row.vehicleNumber || "-" },
        { key: "fuelType", label: "Fuel Type", renderCell: (key, row) => row.fuelType || "-" },
        { key: "vehicleMake", label: "Vehicle Make", renderCell: (key, row) => row.vehicleMake || "-" },
        { key: "insuranceExpiry", label: "Insurance Expiry", renderCell: (key, row) => row.insuranceExpiry || "-" },
        { key: "fitnessExpiry", label: "Fitness Expiry", renderCell: (key, row) => row.fitnessExpiry || "-" },
        { key: "status", label: "Status", renderCell: (key, row) => row.status || "-" },
        { key: "action", label: "Action", renderCell: (key, row) => <div className='flex items-center space-x-2'> <span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span> <button className="btn_primary w-auto ">Select</button></div> },
    ]
    const Data = [
        { id: 1 }
    ]

    const GetVehicle = (page = 1, limit = 10) => {
        const payload = {
            page: page || 1,
            limit: limit || 10
        }
    }

    return (
        <>
            <Header name={"Driver & Vehicle Allocate"} />
            <div className="pb-5 px-6">

                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <div className="flex items-center justify-between">
                        <h6 className="text20 font-semibold text-g1">Allocate Vehicle</h6>
                        <div className="flex space-x-2">
                            <button className='btn_primary w-auto flex items-center space-x-1' onClick={() => navigate(`../driver-vehicle-allocate/driver-allocate/${id}`)}>
                                <span className='icon-left text-[18px] lg:text-[20px] xl:text-[24px]'></span>
                                <span>Back</span>
                            </button>
                            <button className='btn_primary w-auto flex items-center space-x-1'>Save</button>
                        </div>
                    </div>
                    <div className="w-full">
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
                                    <span className="block text-12 md:text-14 font-normal text-g7 mb-0 md:mb-1">Vehicle</span>
                                    <div className='flex items-center space-x-2'>
                                        <img src={assets.car} alt="" className='w-20' />
                                        <span className="text-12 md:text-14 3xl:text-16 font-semibold text-g1 whitespace-nowrap">Wagon R </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap -mx-1.5">
                        <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[350px] p-1.5">
                            <div className="input_sub bg-white w-full max-w-full flex items-center">
                                <label htmlFor="search">
                                    <span className="icon-search text-g7 block text-[18px] xl:text-[20px] cursor-pointer"></span>
                                </label>
                                <input type="text" id="search" className="w-full outline-none bg-transparent text-d3 pl-2.5 text-g1" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
                            </div>
                        </div>
                    </div>

                    {/* Custom Table */}
                    <CustomTable columns={columns} isPagination={true} data={Data} totalRecords={0} handlePageChange={GetVehicle} />
                </div>
            </div>
        </>
    )
}

export default VehicleAllocate