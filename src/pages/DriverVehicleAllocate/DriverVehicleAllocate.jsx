import React, { useState } from 'react'
import Header from '../../components/Header'
import { Dropdown } from 'primereact/dropdown'
import { Calendar } from 'primereact/calendar'
import moment from 'moment'
import CustomTable from '../../components/CustomTable'
import { Link, Links } from 'react-router-dom'

const DriverVehicleAllocate = () => {
    const [selectedTripType, setSelectedTripType] = useState()
    const [search, setSearch] = useState()
    const [selectedStartDate, setSelectedStartDate] = useState()
    const [selectedEndDate, setSelectedEndDate] = useState()

    const columns = [
        { key: 'bookingID', label: 'Booking ID', renderCell: (key, row) => row?.bookingID || "-" },
        { key: 'bookingDate', label: 'Booking Date', renderCell: (key, row) => row?.bookingDate ? moment(row.bookingDate).format("DD/MM/YYYY") : "-" },
        { key: 'bookingType', label: 'Booking Type', renderCell: (key, row) => row?.bookingType || "-" },
        { key: 'tripItinerary', label: 'Trip Itinerary', renderCell: (key, row) => row?.tripItinerary || "-" },
        { key: 'pickupDateTime', label: 'Pickup Date & Time', renderCell: (key, row) => row?.pickupDateTime || "-" },
        { key: 'returnDateTime', label: 'Return Date & Time', renderCell: (key, row) => row?.returnDateTime || "-" },
        { key: 'vehicle', label: 'Vehicle', renderCell: (key, row) => row?.vehicle || "-" },
        { key: 'status', label: 'Status', renderCell: (key, row) => row?.status || "-" },
        { key: 'vendorFare', label: 'Vendor Fare', renderCell: (key, row) => row?.vendorFare || "-" },
        {
            key: 'actions', label: 'Actions', renderCell: (key, row) => <div className='flex items-center space-x-2'><Link to={`./driver-allocate/${row.id}`} className="btn_primary w-auto">Assign</Link> <Link to={`./details/${row.id}`} className='cursor-pointer space-x-2 flex items-center'><span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span> <span className='text-[16px] lg:text-[18px] text-primary underline'>View Details</span></Link>
            </div>
        },
    ]

    const Data = [
        { id: 1, bookingID: "34646" }
    ]

    const GetDriverVehicleAllocate = (page = 1, limit = 10) => {
        const payload = {
            page: page || 1,
            limit: limit || 10,
            search: search || "",
            trip: selectedTripType || "",
            startDate: selectedStartDate || "",
            endDate: selectedEndDate || ""
        }
    }

    return (
        <>
            <Header name={"Driver & Vehicle Allocate"} />
            <div className="pb-5 px-6">
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <h6 className="text20 font-semibold text-g1">Allocate Driver & Vehicle for Booking</h6>
                    <div className="flex flex-wrap -mx-1.5">
                        <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[250px] p-1.5">
                            <div className="input_sub bg-white w-full max-w-full flex items-center">
                                <label htmlFor="search">
                                    <span className="icon-search text-g7 block text-[18px] xl:text-[20px] cursor-pointer"></span>
                                </label>
                                <input type="text" id="search" className="w-full outline-none bg-transparent text-d3 pl-2.5 text-g1" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
                            </div>
                        </div>
                        <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[184px] p-1.5">
                            <Dropdown value={selectedTripType} onChange={(e) => setSelectedTripType(e.value)} options={[{ label: "All", value: "" }]} optionLabel="label" optionValue='value' placeholder="Trip Type" className="w-full flex input_sub" />
                        </div>
                        <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[184px] p-1.5">
                            <Calendar value={selectedStartDate} onChange={(e) => setSelectedStartDate(e.value)} showIcon className='input_sub w-full flex' dateFormat="dd/mm/yy" placeholder='Start Date' />
                        </div>
                        <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[184px] p-1.5">
                            <Calendar value={selectedEndDate} onChange={(e) => setSelectedEndDate(e.value)} showIcon className='input_sub w-full flex' dateFormat="dd/mm/yy" placeholder='End Date' />
                        </div>
                        <div className="w-1/2 xs:w-[105px] p-1.5">
                            <span className="icon-swap text-g1 text-[20px] input_sub text-center cursor-pointer"></span>
                        </div>
                    </div>

                    {/* Custom Table */}
                    <CustomTable columns={columns} isPagination={true} data={Data} totalRecords={0} handlePageChange={GetDriverVehicleAllocate} />
                </div>
            </div>
        </>
    )
}

export default DriverVehicleAllocate