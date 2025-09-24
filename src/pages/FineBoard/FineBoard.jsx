import React, { useState } from 'react'
import Header from '../../components/Header'
import CustomTable from '../../components/CustomTable';
import { assets } from '../../assets/images/assets';
import { Calendar } from 'primereact/calendar';

const FineBoard = () => {
  const [search, setSearch] = useState("")
  const [selectedStartDate, setSelectedStartDate] = useState("")
  const [selectedEndDate, setSelectedEndDate] = useState("")

  const fineBoardData = [];

  const Columns = [
    { key: 'date', label: 'Date', renderCell: (key, row) => row.date },
    { key: 'bookingId', label: 'Booking ID', renderCell: (key, row) => row.bookingId },
    { key: 'driver', label: 'Driver Name', renderCell: (key, row) => row.driver },
    { key: 'vehicle', label: 'Vehicle No.', renderCell: (key, row) => row.vehicle },
    { key: 'penaltyDescription', label: 'Penalty Description', renderCell: (key, row) => row.penaltyDescription },
    { key: 'penaltyAmount', label: 'Penalty Amount', renderCell: (key, row) => `₹ ${row.penaltyAmount}` },
    { key: 'action', label: 'Action', renderCell: (key, row) => <div className='space-x-2 flex items-center'><span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1 cursor-pointer"></span></div> }
  ]

  const GetFineBoard = (page = 1, limit = 10) => {
    const payload = {
      page: page,
      limit: limit,
    }
  }

  return (
    <>
      <Header name={"Fine Board"} />
      <div className="pb-5 px-6">
        <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
          <h6 className="text20 font-semibold text-g1">Fine Board Issued</h6>
          <div className="flex flex-wrap items-center -mx-1.5">
            <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[212px] p-1.5">
              <div className="input_sub bg-white w-full max-w-full flex items-center">
                <label htmlFor="search">
                  <span className="icon-search text-g7 block text-[18px] xl:text-[20px] cursor-pointer"></span>
                </label>
                <input type="text" id="search" value={search} onChange={(e) => setSearch(e.target.value)} className="w-full outline-none bg-transparent text-d3 pl-2.5 text-g1" placeholder="Booking ID" />
              </div>
            </div>
            <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[212px] p-1.5">
              <Calendar value={selectedStartDate} onChange={(e) => setSelectedStartDate(e.value)} dateFormat="dd/mm/yy" showIcon className='input_sub w-full flex' placeholder='End Date' />
            </div>
            <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[212px] p-1.5">
              <Calendar value={selectedEndDate} onChange={(e) => setSelectedEndDate(e.value)} dateFormat="dd/mm/yy" showIcon className='input_sub w-full flex' placeholder='End Date' />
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
          <CustomTable data={fineBoardData} columns={Columns} isPagination={true} totalRecords={0} handlePageChange={GetFineBoard} />

          {/* <div className="flex items-center justify-center flex-col hidden">
            <img src="assets/images/fine.png" alt="fine" />
            <p className="text-14 xl:text-16 font-normal text-g1 max-w-[417px] mx-auto text-center mt-3 lg:mt-5 xl:mt-7">Zero Fine Board Detected</p>
          </div> */}
        </div>
      </div>
    </>
  )
}

export default FineBoard