import React, { useState } from 'react'
import Header from '../../components/Header'
import { Link } from 'react-router-dom'
import { Dropdown } from 'primereact/dropdown'
import { Calendar } from 'primereact/calendar';
import CustomTable from '../../components/CustomTable'
import moment from 'moment';
import BookingResponseDetails from './components/BookingResponseDetails';
import RequestConfirmed from './components/RequestConfirmed';
import ProfileApproved from '../../components/ProfileApproved';

const BambamHub = () => {
    const [isConfirmBooking, setIsConfirmBooking] = useState({ isOpen: false, data: null })
    const [isConfirm, setIsConfirm] = useState(false)
    const [selectedTripType, setSelectedTripType] = useState()
    const [search, setSearch] = useState()
    const [selectedStartDate, setSelectedStartDate] = useState()
    const [selectedEndDate, setSelectedEndDate] = useState()
    const [isProfileApproved, setIsProfileApproved] = useState(true)

    const columns = [
        { key: 'bookingID', label: 'Booking ID', renderCell: (key, row) => row?.bookingID || "-" },
        { key: 'bookingDate', label: 'Booking Date', renderCell: (key, row) => moment(row?.bookingDate).format("DD/MM/YYYY") || "-" },
        { key: 'bookingType', label: 'Booking Type', renderCell: (key, row) => row?.bookingType || "-" },
        { key: 'tripItinerary', label: 'Trip Itinerary', renderCell: (key, row) => row?.tripItinerary || "-" },
        { key: 'pickupDateTime', label: 'Pickup Date & Time', renderCell: (key, row) => row?.pickupDateTime || "-" },
        { key: 'returnDateTime', label: 'Return Date & Time', renderCell: (key, row) => row?.returnDateTime || "-" },
        { key: 'vehicle', label: 'Vehicle', renderCell: (key, row) => row?.vehicle || "-" },
        { key: 'tripFare', label: 'Trip Fare', renderCell: (key, row) => row?.tripFare || "-" },
        {
            key: 'actions', label: 'Actions', renderCell: (key, row) => <div className='flex items-center space-x-2'><button className="btn_primary bg-green border-green hover:text-green hover:border-green" onClick={() => setIsConfirmBooking({ isOpen: true, data: row })}>Confirm</button> <Link to={`./details/${row.id}`} className='cursor-pointer space-x-2 flex items-center'><span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span> <span className='text-[16px] lg:text-[18px] text-primary underline'>View Details</span></Link>
            </div>
        },
    ]

    const Data = [
        { id: 1, bookingID: "34646" }
    ]

    const handleCloseBooking = (confirm) => {
        setIsConfirmBooking({ isOpen: false, data: null })
        if (confirm) {
            setIsConfirm(true)
        }
    }

    const GetBBHubDataList = (page = 1, limit = 10) => {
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
            <Header name={"Bambam Hub"} />
            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="flex flex-wrap 2xl:flex-nowrap items-stretch -mx-1.5 xl:-mx-2.5">
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <div className="bg-white rounded-xl py-2.5 lg:py-3.5 xl:py-5 px-3.5 xl:px-3 2xl:px-7 h-full">
                            <h4 className="text24 text-primary font-semibold">Drivers</h4>
                            <p className="text-12 md:text-14 font-semibold text-g7 mt-1">Available Drivers</p>
                            <span className="block text20 text-g1 font-semibold mt-1 lg:mt-2 mb-2.5 lg:mb-3.5">02</span>
                            <Link to="/manage-drivers" className="btn_primary py-1.5 2xl:py-2 px-2.5 lg:px-3 2xl:px-6 flex items-center space-x-1 w-max">
                                <span className="text-12 2xl:text-14">Manage Drivers</span>
                                <span className="icon-arrow-right text-[18px] lg:text-[20px] xl:text-[24px]"></span>
                            </Link>
                        </div>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <div className="bg-white rounded-xl py-2.5 lg:py-3.5 xl:py-5 px-3.5 xl:px-3 2xl:px-7 h-full">
                            <h4 className="text24 text-primary font-semibold">Bookings</h4>
                            <p className="text-12 md:text-14 font-semibold text-g7 mt-1">Total Bookings</p>
                            <span className="block text20 text-g1 font-semibold mt-1 lg:mt-2 mb-2.5 lg:mb-3.5">128</span>
                            <button className="btn_primary py-1.5 2xl:py-2 px-2.5 lg:px-3 2xl:px-6 flex items-center space-x-1 w-max">
                                <span className="text-12 2xl:text-14">Manage Bookings</span>
                                <span className="icon-arrow-right text-[18px] lg:text-[20px] xl:text-[24px]"></span>
                            </button>
                        </div>
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 2xl:w-1/5 p-1.5 xl:p-2.5">
                        <div className="bg-white rounded-xl py-2.5 lg:py-3.5 xl:py-5 px-3.5 xl:px-3 2xl:px-7 h-full">
                            <h4 className="text24 text-primary font-semibold">Revenue</h4>
                            <p className="text-12 md:text-14 font-semibold text-g7 mt-1">Total Revenue</p>
                            <span className="block text20 text-g1 font-semibold mt-1 lg:mt-2 mb-2.5 lg:mb-3.5">₹1,26,322</span>
                            <button className="btn_primary py-1.5 2xl:py-2 px-2.5 lg:px-3 2xl:px-6 flex items-center space-x-1 w-max">
                                <span className="text-12 2xl:text-14">View Reports</span>
                                <span className="icon-arrow-right text-[18px] lg:text-[20px] xl:text-[24px]"></span>
                            </button>
                        </div>
                    </div>
                    <div className="w-full xl:w-5/12 p-1.5 xl:p-2.5">
                        <div className="bg-white rounded-xl py-2.5 lg:py-3.5 xl:py-5 px-3.5 xl:px-3 2xl:px-7 h-full">
                            <h4 className="text24 text-primary font-semibold">Rides</h4>
                            <div className="w-full max-w-[527px] flex flex-wrap items-center justify-between -mx-2.5">
                                <div className="w-auto p-2.5">
                                    <p className="text-12 md:text-14 font-semibold text-g7">Assigned Rides</p>
                                    <span className="block text20 text-g1 font-semibold mt-1 lg:mt-2">16</span>
                                </div>
                                <div className="w-auto p-2.5">
                                    <p className="text-12 md:text-14 font-semibold text-g7">Ongoing Rides</p>
                                    <span className="block text20 text-g1 font-semibold mt-1 lg:mt-2">14</span>
                                </div>
                                <div className="w-auto p-2.5">
                                    <p className="text-12 md:text-14 font-semibold text-g7">Completed Rides</p>
                                    <span className="block text20 text-g1 font-semibold mt-1 lg:mt-2">14</span>
                                </div>
                                <div className="w-auto p-2.5">
                                    <p className="text-12 md:text-14 font-semibold text-g7">Cancel rides</p>
                                    <span className="block text20 text-g1 font-semibold mt-1 lg:mt-2">02</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <h6 className="text20 font-semibold text-g1">New Ride Requests (02)</h6>
                    <div className="flex flex-wrap -mx-1.5">
                        <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[184px] p-1.5">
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
                    <CustomTable columns={columns} isPagination={true} data={Data} totalRecords={0} handlePageChange={GetBBHubDataList} />
                </div>
            </div >

            {isConfirmBooking.isOpen && <BookingResponseDetails isClose={handleCloseBooking} />}
            {isConfirm && <RequestConfirmed isClose={() => setIsConfirm(false)} />}
            {isProfileApproved && <ProfileApproved onClose={() => setIsProfileApproved(false)} />}
        </>
    )
}

export default BambamHub