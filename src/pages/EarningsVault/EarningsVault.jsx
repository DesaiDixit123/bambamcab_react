import { useState } from 'react'
import Header from '../../components/Header'
import { Calendar } from 'primereact/calendar'
import moment from 'moment'
import CustomTable from '../../components/CustomTable'
import TopUpWallet from './Components/TopUpwallet'
import Withdraw from './Components/Withdraw'

const EarningsVault = () => {
    const [isTopUpWallet, setIsTopUpWallet] = useState(false)
    const [isWithdraw, setIsWithdraw] = useState(false)
    const [selectedStartDate, setSelectedStartDate] = useState("")
    const [selectedEndDate, setSelectedEndDate] = useState("")

    const columns = [
        { key: 'bookingID', label: 'Booking ID', renderCell: (key, row) => row?.bookingID || "-" },
        { key: 'bookingDate', label: 'Booking Date', renderCell: (key, row) => moment(row?.bookingDate).format("DD/MM/YYYY") || "-" },
        { key: 'userName', label: 'User  Name', renderCell: (key, row) => row?.userName || "-" },
        { key: 'tripFare', label: 'Trip Fare', renderCell: (key, row) => row?.tripFare || "-" },
        { key: 'paidAmount', label: 'Paid Amount', renderCell: (key, row) => row?.paidAmount || "-" },
        { key: 'pendingAmount', label: 'Pending Amount', renderCell: (key, row) => row?.pendingAmount || "-" },
        { key: 'commissionAmount', label: 'Commission Amount', renderCell: (key, row) => row?.commissionAmount || "-" },
        { key: 'paymentMode', label: 'Payment Mode', renderCell: (key, row) => row?.paymentMode || "-" },
        {
            key: 'paymentStatus', label: 'Payment Status', renderCell: (key, row) => <div className='flex items-center space-x-2'><button className="btn_primary bg-green border-green hover:text-green hover:border-green" >Confirm</button> <Link to={`./details/${row.id}`} className='cursor-pointer space-x-2 flex items-center'><span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span> <span className='text-[16px] lg:text-[18px] text-primary underline'>View Details</span></Link>
            </div>
        },
        {
            key: 'tripStatus', label: 'Trip Status', renderCell: (key, row) => <div className='flex items-center space-x-2'><button className="btn_primary bg-green border-green hover:text-green hover:border-green" >Confirm</button> <Link to={`./details/${row.id}`} className='cursor-pointer space-x-2 flex items-center'><span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1"></span> <span className='text-[16px] lg:text-[18px] text-primary underline'>View Details</span></Link>
            </div>
        },
    ]



    const FilterData = () => {
        const payload = {
            startDate: selectedStartDate ? moment(selectedStartDate).format('DD-MM-YYYY') : '',
            endDate: selectedEndDate ? moment(selectedEndDate).format('DD-MM-YYYY') : '',
        }
    }
    return (
        <>
            <Header name={"Earnings Vault"} />
            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <div className="flex flex-wrap items-center -mx-1">
                        <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[250px] p-1">
                            <Calendar value={selectedStartDate} onChange={(e) => setSelectedStartDate(e.value)} showIcon dateFormat="dd/mm/yy" className='input_sub w-full flex' placeholder='Start Date' />
                        </div>
                        <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[250px] p-1">
                            <Calendar value={selectedEndDate} onChange={(e) => setSelectedEndDate(e.value)} showIcon dateFormat="dd/mm/yy" className='input_sub w-full flex' placeholder='End Date' />
                        </div>
                        <div className="w-1/2 xs:w-[99px] p-1">
                            <span className="icon-search text-g1 text-[20px] input_sub bg-white text-center cursor-pointer" onClick={FilterData}></span>
                        </div>
                        <div className="w-1/2 xs:w-[99px] p-1">
                            <span className="icon-download text-g1 text-[20px] input_sub bg-white text-center"></span>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center">
                        <h6 className="text20 font-semibold text-g1">Earnings Summary</h6>
                        <div className="ml-auto">
                            <button className="btn_primary flex items-center space-x-2" onClick={() => setIsTopUpWallet(true)}>
                                <span className="icon-wallet text-[18px] lg:text-[20px] xl:text-[24px]"></span>
                                <span>Top-Up</span>
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-stretch -mx-2.5 xl:-mx-3.5">
                        <div className="w-full xs:w-1/2 2xl:w-1/3 p-2.5 xl:p-3.5">
                            <div className="rounded-xl py-2.5 xl:py-4 px-4 xl:px-6 space-y-2 shadow block h-full  bg-l4 border border-l2">
                                <div className="flex items-center justify-between">
                                    <span className="block text-14 md:text-16 font-semibold text-g7 mb-0 md:mb-1">Wallet Balance </span>
                                    <p className="block text-12 md:text-14 font-normal text-primary mb-0 md:mb-1"><span className='icon-clear text-10 md:text-12'></span> <span>History</span> </p>
                                </div>
                                <span className='text-16 md:text-20 3xl:text-24 font-semibold text-green whitespace-nowrap'>₹50000</span>
                                <button className="btn_primary flex items-center w-auto space-x-2" onClick={() => setIsWithdraw(true)}>
                                    <span className="icon-withdraw text-[18px] lg:text-[20px] xl:text-[24px]"></span>
                                    <span>Withdraw</span>
                                </button>
                            </div>
                        </div>
                        <div className="w-full xs:w-1/2 2xl:w-1/3 p-2.5 xl:p-3.5">
                            <div className="rounded-xl py-2.5 xl:py-4 px-4 xl:px-6 shadow block h-full  bg-l4 border border-l2">
                                <span className="block text-14 md:text-16 font-semibold text-g7 mb-0 md:mb-1">Miss Rides Loss</span>
                                <div className="flex items-center justify-between mt-11 md:mt-14">
                                    <span className='text-16 md:text-20 3xl:text-24 font-semibold text-red-500 whitespace-nowrap'>200</span>
                                    <span className='text-16 md:text-20 3xl:text-24 font-semibold text-g1 whitespace-nowrap'>₹50000</span>
                                </div>
                            </div>
                        </div>
                        <div className="w-full xs:w-1/2 2xl:w-1/3 p-2.5 xl:p-3.5">
                            <div className="rounded-xl py-2.5 xl:py-4 px-4 xl:px-6 shadow block h-full  bg-l4 border border-l2">
                                <span className="block text-14 md:text-16 font-semibold text-g7 mb-0 md:mb-1">Driver’s Collection Pending</span>
                                <span className='text-16 md:text-20 3xl:text-24 font-semibold text-red-500 whitespace-nowrap mt-11 md:mt-14 block'>₹28000</span>
                            </div>
                        </div>
                        <div className="w-full xs:w-1/2 2xl:w-1/3 p-2.5 xl:p-3.5">
                            <div className="rounded-xl py-2.5 xl:py-4 px-4 xl:px-6 shadow block h-full  bg-l4 border border-l2">
                                <span className="block text-14 md:text-16 font-semibold text-g7 mb-0 md:mb-1">Net Total Earnings</span>
                                <span className='text-16 md:text-20 3xl:text-24 font-semibold text-green whitespace-nowrap mt-11 md:mt-14 block'>₹28000</span>
                            </div>
                        </div>
                        <div className="w-full xs:w-1/2 2xl:w-1/3 p-2.5 xl:p-3.5">
                            <div className="rounded-xl py-2.5 xl:py-4 px-4 xl:px-6 shadow block h-full  bg-l4 border border-l2">
                                <span className="block text-14 md:text-16 font-semibold text-g7 mb-0 md:mb-1">Paid By Bam Bam</span>
                                <span className='text-16 md:text-20 3xl:text-24 font-semibold text-g1 whitespace-nowrap mt-11 md:mt-14 block'>₹50000</span>
                            </div>
                        </div>
                        <div className="w-full xs:w-1/2 2xl:w-1/3 p-2.5 xl:p-3.5">
                            <div className="rounded-xl py-2.5 xl:py-4 px-4 xl:px-6 shadow block h-full  bg-l4 border border-l2">
                                <span className="block text-14 md:text-16 font-semibold text-g7 mb-0 md:mb-1">Bam Bam Outstanding</span>
                                <span className='text-16 md:text-20 3xl:text-24 font-semibold text-red-500 whitespace-nowrap mt-11 md:mt-14 block'>₹28000</span>
                            </div>
                        </div>
                    </div>
                    <div className="w-full overflow-x-auto custom_table">
                        <table className="w-full border-collapse border border-l3">
                            <thead>
                                <tr>
                                    {/* style="text-align: center; background-color: #D8E2EF;border-right: 1px solid #B6C1D2;" */}
                                    <th colSpan="5" style={{ textAlign: "center", backgroundColor: "#D8E2EF" }} >Execute Booking Summary</th>
                                </tr>
                                <tr>
                                    <th></th>
                                    <th>All</th>
                                    <th>Oneway</th>
                                    <th>Round Trip</th>
                                    <th>Local Rental Trip</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Total Booking</td>
                                    <td>0</td>
                                    <td>0</td>
                                    <td>0</td>
                                    <td>0</td>
                                </tr>
                                <tr>
                                    <td>Vendor Billed</td>
                                    <td>0</td>
                                    <td>0</td>
                                    <td>0</td>
                                    <td>0</td>
                                </tr>
                                <tr>
                                    <td>Vender Unbilled</td>
                                    <td>0</td>
                                    <td>0</td>
                                    <td>0</td>
                                    <td>0</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <CustomTable data={[]} columns={columns} isPagination={false} />

                </div>
            </div>
            {isTopUpWallet && <TopUpWallet isClose={() => setIsTopUpWallet(false)} />}
            {isWithdraw && <Withdraw isClose={() => setIsWithdraw(false)} />}
        </>
    )
}

export default EarningsVault