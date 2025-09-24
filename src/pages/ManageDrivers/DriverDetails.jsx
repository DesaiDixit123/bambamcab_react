import React, { useState } from 'react'
import Header from '../../components/Header'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/images/assets'
import moment from 'moment'
import { Dropdown } from 'primereact/dropdown'
import { Status } from '../../common/CommonArray'
import { Calendar } from 'primereact/calendar'
import CustomTable from '../../components/CustomTable'

const DriverDetails = () => {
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
    { key: 'actions', label: 'Actions', renderCell: (key, row) => <Link to={`../trip-logs/details/${row.id}`} className='cursor-pointer space-x-2 flex items-center'><span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span></Link> },

  ]
  const Data = [{ id: 1 }]

  return (
    <>
      <Header name={"Manage Drivers"} />
      <div className="pb-5 px-6 space-y-3 lg:space-y-5">
        <div className="flex items-center justify-between">
          <Link to={"../manage-drivers"} className="btn_primary flex items-center w-auto space-x-2">
            <span className="icon-left text-[20px] xl:text-[24px]"></span>
            <span>Back</span>
          </Link>
        </div>
        <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
          <div className="flex flex-wrap items-start -mx-2 xl:-mx-3 ">
            <div className="w-full p-2 xl:p-3 space-y-4 xl:space-y-6">
              <div className="w-full">
                <div className="bg-l4 py-3 lg:py-4 xl:py-6 px-5 md:px-8 lg:px-10 xl:px-12 rounded-xl md:rounded-2xl lg:rounded-3xl">
                  <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary mb-6">Driver  Information</h5>
                  <div className="flex flex-wrap -mx-1.5">
                    <div className="w-full xl:w-2/12 p-1.5 flex xl:block">
                      <div className="w-1/2 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-full p-2 xl:p-3">
                        <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">Driver Photo</span>
                        <div className="w-24 sm:w-28 2xl:w-36 3xl:w-[150px] h-24 sm:h-28 2xl:h-32 3xl:h-36 rounded-xl overflow-hidden">
                          <img src={assets.pan_card} className="w-full h-full object-cover" alt="driver_photo" />
                        </div>
                      </div>
                      <div className="w-1/2 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-full p-2 xl:p-3">
                        <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">Dl Image</span>
                        <div className="w-24 sm:w-28 2xl:w-36 3xl:w-[150px] h-24 sm:h-28 2xl:h-32 3xl:h-36 rounded-xl overflow-hidden">
                          <img src={assets.pan_card} className="w-full h-full object-cover" alt="Dl Image" />
                        </div>
                      </div>
                    </div>
                    <div className="w-full xl:w-10/12 p-1.5">
                      <div className="flex flex-wrap items-center -mx-2 xl:-mx-3 space-y-3">
                        <div className="w-full sm:w-1/2 md:w-5/12 3xl:w-[30%] p-2 xl:p-3 mt-3">
                          <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">Driver Name</span>
                          <span className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">Dharmendrasinh Atesinh Thakor</span>
                        </div>
                        <div className="w-1/2  md:w-4/12 3xl:w-[20%] p-2 xl:p-3">
                          <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">Mobile No.</span>
                          <span className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">+91 9998220878</span>
                        </div>
                        <div className="w-1/2 md:w-3/12 3xl:w-[25%] p-2 xl:p-3">
                          <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">Date of Birth</span>
                          <span className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">24-06-2005</span>
                        </div>
                        <div className="w-full xs:w-1/2 md:w-5/12 3xl:w-[20%] p-2 xl:p-3">
                          <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">DL Number</span>
                          <span className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">MH0220080225741</span>
                        </div>
                        <div className="w-1/2  md:w-4/12 3xl:w-[30%] p-2 xl:p-3">
                          <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">DL Issue Date</span>
                          <span className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">14-06-025</span>
                        </div>
                        <div className="w-1/2 md:w-3/12 3xl:w-[20%] p-2 xl:p-3">
                          <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">DL Validity</span>
                          <span className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">14-06-2035</span>
                        </div>
                        <div className="w-full xs:w-1/2 md:w-5/12 3xl:w-[25%] p-2 xl:p-3">
                          <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">Language Known</span>
                          <span className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">Hindi, English, Gujarati</span>
                        </div>
                        <div className="w-1/2  md:w-4/12 3xl:w-[20%] p-2 xl:p-3">
                          <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">Vehicles Driver</span>
                          <span className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">Car,Bus</span>
                        </div>
                        <div className="w-1/2 md:w-3/12 3xl:w-[30%] p-2 xl:p-3">
                          <span className="block text-12 md:text-14 font-semibold text-g7 whitespace-nowrap mb-1 2xl:mb-2">Register Date</span>
                          <span className="text-14 md:text-16 xl:text-18 3xl:text-20 font-semibold text-g1 whitespace-nowrap">14-06-2025</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h5 className="text-16 lg:text-18 xl:text-20 font-bold text-primary my-6">Trip History</h5>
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default DriverDetails