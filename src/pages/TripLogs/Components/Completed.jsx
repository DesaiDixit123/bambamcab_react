import React, { useEffect, useState } from 'react'
import { assets } from '../../../assets/images/assets'
import CustomTable from '../../../components/CustomTable'
import { Calendar } from 'primereact/calendar'
import { Dropdown } from 'primereact/dropdown'
import moment from 'moment/moment'
import { TripType } from '../../../common/CommonArray'
import { Link } from 'react-router-dom'

const Completed = () => {
    const [selectedTripType, setSelectedTripType] = useState()
    const [searchText, setSearchText] = useState()
    const [selectedStartDate, setSelectedStartDate] = useState()
    const [selectedEndDate, setSelectedEndDate] = useState()
    const statusColors = {
        "Ongoing": "pending",
        "Upcoming": "pending",
        "Completed": "allocate",
        "Cancelled": "cancel"
    }
    const columns = [
        { key: 'bookingID', label: 'Booking ID', renderCell: (key, row) => row?.bookingID || "-" },
        { key: 'bookingDate', label: 'Booking Date', renderCell: (key, row) => row?.bookingDate ? moment(row.bookingDate).format("DD/MM/YYYY") : "-" },
        { key: 'bookingType', label: 'Booking Type', renderCell: (key, row) => row?.bookingType || "-" },
        { key: 'tripItinerary', label: 'Trip Itinerary', renderCell: (key, row) => row?.tripItinerary || "-" },
        { key: 'pickupDateTime', label: 'Pickup Date & Time', renderCell: (key, row) => row?.pickupDateTime || "-" },
        { key: 'returnDateTime', label: 'Return Date & Time', renderCell: (key, row) => row?.returnDateTime || "-" },
        { key: 'vehicle', label: 'Vehicle', renderCell: (key, row) => row?.vehicle || "-" },
        { key: 'tripFare', label: 'Trip Fare', renderCell: (key, row) => row?.finalVendorAmount || "-" },
        { key: 'tripStatus', label: 'Trip Status', renderCell: (key, row) => row?.tripStatus || "-" },
        { key: 'actions', label: 'Actions', renderCell: (key, row) => <Link to={`../details/${row.id}`} className='cursor-pointer space-x-2 flex items-center'><span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span> <span className='text-[16px] lg:text-[18px] text-primary underline'>View Details</span></Link> },
    ]

    const Data = [
        { id: 1, bookingID: "34646" }
    ]

    const GetTripLogList = (page = 1, limit = 10) => {
        const payload = {
            page: page,
            limit: limit,
            startDate: selectedStartDate ? moment(selectedStartDate).format("DD-MM-YYYY") : "",
            endDate: selectedEndDate ? moment(selectedEndDate).format("DD-MM-YYYY") : "",
            search: searchText || ""
        }
    }
    useEffect(() => { GetTripLogList() }, [selectedStartDate, selectedEndDate, searchText])

    return (
        <>
            <div className="flex flex-wrap -mx-1.5">
                <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[184px] p-1.5">
                    <div className="input_sub bg-white w-full max-w-full flex items-center">
                        <label htmlFor="search">
                            <span className="icon-search text-g7 block text-[18px] xl:text-[20px] cursor-pointer"></span>
                        </label>
                        <input type="text" id="search" className="w-full outline-none bg-transparent text-d3 pl-2.5 text-g1" placeholder="Search" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
                    </div>
                </div>
                <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[184px] p-1.5">
                    <Dropdown value={selectedTripType} onChange={(e) => setSelectedTripType(e.value)} options={[{ label: "All", value: "" }, ...TripType]} optionLabel="label" optionValue='value' placeholder="Trip Type" className="w-full flex input_sub" />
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
                <div className="w-1/2 xs:w-auto p-1.5 lg:p-2 2xl:p-3 xl:ml-auto">
                    <button className="excel_btn flex items-center justify-center md:justify-normal space-x-1">
                        <img src={assets.excel_icon} alt="" className='w-[18px] lg:w-[20px] xl:w-[24px] h-[18px] lg:h-[20px] xl:h-[24px]' />
                        <span>Export</span>
                    </button>
                </div>
            </div>
            {/* Custom Table */}
            <CustomTable data={Data} columns={columns} isPagination={true} totalRecords={3} handlePageChange={GetTripLogList} />
        </>
    )
}

export default Completed