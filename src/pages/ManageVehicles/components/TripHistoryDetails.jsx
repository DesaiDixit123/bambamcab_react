import React, { useState } from 'react'
import CustomTable from '../../../components/CustomTable'
import { Dropdown } from 'primereact/dropdown'
import { Calendar } from 'primereact/calendar'
import { assets } from '../../../assets/images/assets'
import { Status } from '../../../common/CommonArray'
import moment from 'moment'
import { Link } from 'react-router-dom'

const TripHistoryDetails = () => {
    const [selectedStatus, setSelectedStatus] = useState("")
    const [selectedDate, setSelectedDate] = useState("")

    const GetBookingHistory = (page = 1, limit = 10) => {
        const payload = {
            page: page || 1,
            limit: limit || 10,
            status: selectedStatus || "",
            date: selectedDate ? moment(selectedDate).format("DD-MM-YYYY") : ""
        }
    }

    const Column = [
        { key: 'bookingID', label: 'Booking ID', renderCell: (key, row) => row?.bookingID || "-" },
        { key: 'bookingDate', label: 'Booking Date', renderCell: (key, row) => row?.bookingDate ? moment(row.bookingDate).format("DD/MM/YYYY") : "-" },
        { key: 'bookingType', label: 'Booking Type', renderCell: (key, row) => row?.bookingType || "-" },
        { key: 'tripItinerary', label: 'Trip Itinerary', renderCell: (key, row) => row?.tripItinerary || "-" },
        { key: 'pickupDateTime', label: 'Pickup Date & Time', renderCell: (key, row) => row?.pickupDateTime || "-" },
        { key: 'returnDateTime', label: 'Return Date & Time', renderCell: (key, row) => row?.returnDateTime || "-" },
        { key: 'vehicle', label: 'Vehicle', renderCell: (key, row) => row?.vehicle || "-" },
        { key: 'tripFare', label: 'Trip Fare', renderCell: (key, row) => row?.finalVendorAmount || "-" },
        { key: 'tripStatus', label: 'Trip Status', renderCell: (key, row) => row?.tripStatus || "-" },
        { key: 'actions', label: 'Actions', renderCell: (key, row) => <Link to={`../../trip-logs/details/${row.id}`} className='cursor-pointer'><span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span></Link> },

    ]
    const Data = [{ id: 1 }]


    return (
        <div className="bg-white p-8 rounded-xl md:rounded-2xl lg:rounded-3xl">
            <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-6">Trip History</h5>
            <div className="">
                <div className="flex flex-wrap items-start -mx-2 2xl:-mx-3.5 pb-2 2xl:pb-3.5">
                    <div className="w-full 2xl:w-7/12">
                        <div className="flex flex-wrap items-stretch">
                            <div className="w-full xs:w-1/2 md:w-1/3 p-2 2xl:p-3.5">
                                <div className="bg-white rounded-2xl border border-l2 py-2.5 xl:py-4 px-4 xl:px-6 h-full">
                                    <span className="block text-14 font-normal text-g7 mb-1 md:mb-2">Total Trips</span>
                                    <h4 className="text-16 lg:text-20 xl:text-24 2xl:text-30 font-semibold text-g1">3000</h4>
                                </div>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 p-2 2xl:p-3.5">
                                <div className="bg-white rounded-2xl border border-l2 py-2.5 xl:py-4 px-4 xl:px-6 h-full">
                                    <span className="block text-14 font-normal text-g7 mb-1 md:mb-2">Completed Trips</span>
                                    <h4 className="text-16 lg:text-20 xl:text-24 2xl:text-30 font-semibold text-[#12724A]">2450</h4>
                                </div>
                            </div>
                            <div className="w-full xs:w-1/2 md:w-1/3 p-2 2xl:p-3.5">
                                <div className="bg-white rounded-2xl border border-l2 py-2.5 xl:py-4 px-4 xl:px-6 h-full">
                                    <span className="block text-14 font-normal text-g7 mb-1 md:mb-2">Cancelled Trips</span>
                                    <h4 className="text-16 lg:text-20 xl:text-24 2xl:text-30 font-semibold text-[#FF3B30]">550</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full 2xl:w-5/12">
                        <div className="flex lg:flex-nowrap flex-wrap xl:justify-end">
                            <div className="w-full xs:w-1/2 md:w-48 2xl:w-[224px] p-1.5 2xl:p-3">
                                <Dropdown value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} options={Status} optionLabel="label" placeholder='Select Status' className="w-full flex input_sub" optionValue='value' />
                            </div>
                            <div className="w-full xs:w-1/2 md:w-48 2xl:w-[224px] p-1.5 2xl:p-3">
                                <Calendar showIcon placeholder='Date' dateFormat="dd/mm/yy" className='input_sub flex w-full' value={selectedDate} onChange={(e) => setSelectedDate(e.value)} />
                            </div>
                            <div className="w-full xs:w-1/2 md:w-auto p-1.5 lg:p-2 2xl:p-3 xl:ml-auto">
                                <button className="excel_btn flex items-center justify-center md:justify-normal space-x-1">
                                    <img src={assets.excel_icon} alt="" className='w-[18px] lg:w-[20px] xl:w-[24px] h-[18px] lg:h-[20px] xl:h-[24px]' />
                                    <span>Export</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <CustomTable columns={Column} data={Data} isPagination={true} totalRecords={0} handlePageChange={GetBookingHistory} />
            </div>
        </div>
    )
}

export default TripHistoryDetails