import React, { useState } from 'react'
import Header from '../../components/Header'
import { assets } from '../../assets/images/assets'
import CustomTable from '../../components/CustomTable'
import { Link } from 'react-router-dom'

const Support = () => {
    const [search, setSearch] = useState("")
    const Columns = [
        { key: 'ticketId', label: 'Ticket ID', renderCell: (key, row) => row?.ticketId || "-" },
        { key: 'issueCategory', label: 'Issue Category', renderCell: (key, row) => row?.issueCategory || "-" },
        { key: 'description', label: 'Description', renderCell: (key, row) => row?.description || "-" },
        { key: 'status', label: 'Status', renderCell: (key, row) => row?.status || "-" },
        {
            key: 'actions', label: 'Actions', renderCell: (key, row) => <div className="flex items-center space-x-2">
                <Link className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1 cursor-pointer" to={`./details/${row.id}`}></Link>
                <Link className="icon-edit text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1 cursor-pointer" to={`./edit/${row.id}`}></Link>
            </div>
        },
    ]
    const GetSupport = (page = 1, limit = 10) => {
        const payload = {
            page: page || 1,
            limit: limit || 10,
            search: search | ""
        }
    }
    return (
        <>
            <Header name={"Support"} />
            <div className="pb-5 px-6">
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <div className="flex items-center justify-between">
                        <h6 className="text20 font-semibold text-g1">My Tickets</h6>
                        <Link to={"./create"} className='btn_primary w-auto'>Add Ticket</Link>
                    </div>
                    <div className="flex flex-wrap items-center -mx-1.5">
                        <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[212px] p-1.5">
                            <div className="input_sub bg-white w-full max-w-full flex items-center">
                                <label htmlFor="search">
                                    <span className="icon-search text-g7 block text-[18px] xl:text-[20px] cursor-pointer"></span>
                                </label>
                                <input type="text" id="search" value={search} onChange={(e) => setSearch(e.target.value)} className="w-full outline-none bg-transparent text-d3 pl-2.5 text-g1" placeholder="Booking ID" />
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

                    {/* Support Ticket Table */}
                    <CustomTable data={[{id:1}]} columns={Columns} isPagination={true} totalRecords={0} handlePageChange={GetSupport} />
                </div>
            </div>
        </>
    )
}

export default Support