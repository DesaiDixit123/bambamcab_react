import React, { useState } from 'react'
import Header from '../../components/Header'
import CustomTable from '../../components/CustomTable'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/images/assets'

const ManageDrivers = () => {
  const [search, setSearch] = useState('')
  const DriversList = [
    { id: 1, }
  ]
  const Columns = [
    {
      key: 'driverName', label: 'Driver Name', renderCell: (key, row) => <div className="flex items-center space-x-2.5">
        <div className="w-5 h-5 rounded-full overflow-hidden">
          <img src={assets.profile} className="w-full h-full object-cover" alt="profile" />
        </div>
        <span>{row.name || "-"}</span>
      </div>
    },
    { key: 'phoneNumber', label: 'Phone Number', renderCell: (key, row) => row.phoneNumber },
    { key: 'dob', label: 'Date of Birth', renderCell: (key, row) => row.dob },
    { key: 'dlNumber', label: 'DL Number', renderCell: (key, row) => row.dlNumber },
    { key: 'address', label: 'Address', renderCell: (key, row) => row.address },
    {
      key: 'actions', label: 'Actions', renderCell: (key, row) => (<div className="flex items-center space-x-2">
        <Link className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1 cursor-pointer" to={`./details/${row.id}`}></Link>
        <Link className="icon-edit text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1 cursor-pointer" to={`./edit/${row.id}`}></Link>
      </div>
      )
    }]

  const GetDriverList = (page = 1, limit = 10) => {
    const payload = {
      page: page,
      limit: limit,
      search: search,
    }
  }


  return (
    <>
      <Header name={"Manage Drivers"} />
      <div className="pb-5 px-6 space-y-3 lg:space-y-5">
        <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
          <div className="flex items-center justify-between">
            <h6 className="text20 font-semibold text-g1">All Drivers</h6>
            <Link to={"./create"} className='btn_primary w-auto'>Add New Driver</Link>
          </div>
          <div className="flex flex-wrap -mx-1.5">
            <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[280px] p-1.5">
              <div className="input_sub bg-white w-full max-w-full flex items-center">
                <label htmlFor="search">
                  <span className="icon-search text-g7 block text-[18px] xl:text-[20px] cursor-pointer"></span>
                </label>
                <input type="text" id="search" className="w-full outline-none bg-transparent text-d3 pl-2.5 text-g1" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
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
          <CustomTable columns={Columns} isPagination={true} data={DriversList} totalRecords={0} handlePageChange={GetDriverList} />
        </div>
      </div >
    </>
  )
}

export default ManageDrivers