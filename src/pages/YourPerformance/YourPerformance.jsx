import React, { useEffect, useState } from 'react'
import Header from '../../components/Header'
import moment from 'moment'
import { Calendar } from 'primereact/calendar'
import CustomTable from '../../components/CustomTable'
import { useNavigate } from 'react-router-dom'

const YourPerformance = () => {
    const navigate = useNavigate()
    const today = moment();
    const endOfWeek = moment(today).add(6, 'days');
    const startOfLast4Weeks = moment(today).subtract(28, 'days');
    const endOfLast4Weeks = moment(today).subtract(1, 'days');
    const [selectedStartDate, setSelectedStartDate] = useState("")
    const [selectedEndDate, setSelectedEndDate] = useState("")
    const statusColors = {
        "Exclusive Partner": "#00A155",
        "Preferred Partner": "#8100A1",
        "Trusted Partner": "#0046A1",
        "Standard Partner": "#A30003"
    };

    // Data for Score and Status table
    const ScoreAndStatusData = [
        {
            score: "9 and 10",
            status: "Exclusive Partner",
            advantages: "You will get to see the bookings first. You will also get broadcast in WhatsApp. We will assign booking SAME TIME when responding."
        },
        {
            score: "7 and 8",
            status: "Preferred Partner",
            advantages: "You will get to see the bookings after they have been exposed to Exclusive Partners. You will also get broadcast in WhatsApp. Will try to assign booking SAME TIME when responding."
        },
        {
            score: "5 and 6",
            status: "Trusted Partner",
            advantages: "You will receive booking broadcasts slightly after Preferred Partners. Your timely responses and service quality are being monitored closely. Maintain consistency to unlock higher-tier benefits and earlier access to bookings."
        },
        {
            score: "1 to 4",
            status: "Standard Partner",
            advantages: "Please remain very active on V and watch for notifications. Deliver the best services so that next week you can come in Exclusive or Preferred category and get much more business than now."
        }
    ]
    const ScoreAndStatusColumns = [
        { key: 'score', label: 'Score', renderCell: (key, row) => row?.score },
        {
            key: 'status', label: 'Status', renderCell: (key, row) => {
                let color = statusColors[row.status]
                return <span style={{ color }}>{row.status}</span>;
            }
        },
        { key: 'advantages', label: 'Advantages', renderCell: (key, row) => row?.advantages }
    ]

    // Inventory data
    const InventoryData = [{ total: 0, sedan: 0, suv: 0, crysta: 0, innova: 0, others: 0 }]
    const InventoryColumns = [
        { key: 'total', label: 'Total', renderCell: (key, row) => row?.total },
        { key: 'sedan', label: 'Sedan', renderCell: (key, row) => row?.sedan },
        { key: 'suv', label: 'SUV', renderCell: (key, row) => row?.suv },
        { key: 'crysta', label: 'Crysta', renderCell: (key, row) => row?.crysta },
        { key: 'innova', label: 'Innova', renderCell: (key, row) => row?.innova },
        { key: 'others', label: 'Others', renderCell: (key, row) => row?.others }]

    // Weeks Performance Data
    const weeksPerformanceData = [
        { week: "09 Jun - 15 Jun", status: "Standard Partner", revenueOffered: "0", revenueExecuted: "0", inactiveStatus: "No" },
        { week: "02 Jun - 08 Jun", status: "Standard Partner", revenueOffered: "0", revenueExecuted: "0", inactiveStatus: "No" },
        { week: "26 May - 01 Jun", status: "Standard Partner", revenueOffered: "0", revenueExecuted: "0", inactiveStatus: "No" },
        { week: "19 May - 25 May", status: "Standard Partner", revenueOffered: "0", revenueExecuted: "0", inactiveStatus: "No" }
    ];
    const weeksPerformanceColumns = [
        { key: 'week', label: 'Week', renderCell: (key, row) => row?.week },
        {
            key: 'status', label: 'Status', renderCell: (key, row) => {
                let color = statusColors[row.status]
                return <span style={{ color }}>{row.status}</span>;
            }
        },
        { key: 'revenueOffered', label: 'Revenue Offered($)', renderCell: (key, row) => `₹ ${row?.revenueOffered}` },
        { key: 'revenueExecuted', label: 'Revenue Executed($)', renderCell: (key, row) => `₹ ${row?.revenueExecuted}` },
        { key: 'inactiveStatus', label: 'Inactive Status', renderCell: (key, row) => row?.inactiveStatus }
    ]

    const FetchPerformanceData = () => {
        const payload = {
            startDate: selectedStartDate ? moment(selectedStartDate).format("DD-MM-YYYY") : "",
            endDate: selectedEndDate ? moment(selectedEndDate).format("DD-MM-YYYY") : "",
        }
    }

    useEffect(() => { FetchPerformanceData() }, [selectedStartDate, selectedEndDate])

    return (
        <>
            <Header name={`Your Performance: Current Week (${today.format('DD MMM')} - ${endOfWeek.format('DD MMM')})`} />

            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="flex flex-wrap items-center -mx-1">
                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[204px] p-1">
                        <Calendar value={selectedStartDate} onChange={(e) => setSelectedStartDate(e.value)} showIcon dateFormat="dd/mm/yy" className='input_sub w-full flex' placeholder='Start Date' />
                    </div>
                    <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[204px] p-1">
                        <Calendar value={selectedEndDate} onChange={(e) => setSelectedEndDate(e.value)} showIcon dateFormat="dd/mm/yy" className='input_sub w-full flex' placeholder='End Date' />
                    </div>
                </div>
                <div className="flex flex-wrap items-stretch -mx-2 xl:-mx-3">
                    <div className="w-full sm:w-1/2 xl:w-1/3 p-2 xl:p-3">
                        <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl h-full">
                            <div className="flex items-center justify-between">
                                <span className="inline-block text-14 xl:text-16 font-semibold">Your Score</span>
                                <span className="inline-block text-14 text-g6 font-normal">Target : 10/10</span>
                            </div>
                            <h5 className="text24 font-semibold text-g1 mt-2.5 lg:mt-4">3 <span className="text-g7">/10</span></h5>
                        </div>
                    </div>
                    <div className="w-full sm:w-1/2 xl:w-1/3 p-2 xl:p-3">
                        <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl h-full">
                            <span className="inline-block text-14 xl:text-16 font-semibold">Your Status</span>
                            <h5 className="text24 font-semibold text-g1 mt-2.5 lg:mt-4">Standard Partner</h5>
                            <p className="text-12 md:text-14 font-normal text-g6 mt-1.5 md:mt-2">Improve your score to reach Trusted Partner.</p>
                        </div>
                    </div>
                    <div className="w-full sm:w-1/2 xl:w-1/3 p-2 xl:p-3">
                        <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl h-full">
                            <span className="inline-block text-14 xl:text-16 font-semibold">Your Inventory</span>
                            <h5 className="text24 font-semibold text-g1 mt-2.5 lg:mt-4">0</h5>
                            <p className="text-12 md:text-14 font-normal text-g6 mt-1.5 md:mt-2">Add vehicles to increase bookings</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl">
                    <h6 className="text20 text-g1 font-semibold">Performance Metrics</h6>
                    <p className="text-12 md:text-14 font-normal text-g6 mt-1.5">Your score for {today.format('DD MMM')} - {endOfWeek.format('DD MMM')} is based on last 4 weeks data from {startOfLast4Weeks.format('DD MMM')} - {endOfLast4Weeks.format('DD MMM')}</p>
                    <div className="flex flex-wrap items-stretch -mx-1.5 2xl:-mx-2.5 mt-2.5">
                        <div className="w-full sm:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-1/5 p-1.5 2xl:p-2.5">
                            <div className="bg-white border border-l3 rounded-xl p-3 lg:p-4 xl:p-5 h-full">
                                <h6 className="text-14 font-semibold text-g1">Customer Feedback (NPS)</h6>
                                <span className="block text24 font-semibold text-g1 mt-1.5 lg:mt-2.5">0%</span>
                                <p className="text-12 md:text-14 font-normal text-g6 mt-1 lg:mt-2">Above 80% required for Trusted Partner</p>
                                <span className="pending mt-1 lg:mt-2">Target: 80% +</span>
                            </div>
                        </div>
                        <div className="w-full sm:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-1/5 p-1.5 2xl:p-2.5">
                            <div className="bg-white border border-l3 rounded-xl p-3 lg:p-4 xl:p-5 h-full">
                                <h6 className="text-14 font-semibold text-g1">Driver App Billing %</h6>
                                <span className="block text24 font-semibold text-g1 mt-1.5 lg:mt-2.5">0%</span>
                                <p className="text-12 md:text-14 font-normal text-g6 mt-1 lg:mt-2">Above 90% required for higher tier</p>
                                <span className="pending mt-1 lg:mt-2">Target: 90% +</span>
                            </div>
                        </div>
                        <div className="w-full sm:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-1/5 p-1.5 2xl:p-2.5">
                            <div className="bg-white border border-l3 rounded-xl p-3 lg:p-4 xl:p-5 h-full">
                                <h6 className="text-14 font-semibold text-g1">Driver On Time %</h6>
                                <span className="block text24 font-semibold text-g1 mt-1.5 lg:mt-2.5">0%</span>
                                <p className="text-12 md:text-14 font-normal text-g6 mt-1 lg:mt-2">Above 95% required for higher tier</p>
                                <span className="pending mt-1 lg:mt-2">Target: 95% +</span>
                            </div>
                        </div>
                        <div className="w-full sm:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-1/5 p-1.5 2xl:p-2.5">
                            <div className="bg-white border border-l3 rounded-xl p-3 lg:p-4 xl:p-5 h-full">
                                <h6 className="text-14 font-semibold text-g1">Unfulfillment</h6>
                                <span className="block text24 font-semibold text-g1 mt-1.5 lg:mt-2.5">0%</span>
                                <p className="text-12 md:text-14 font-normal text-g6 mt-1 lg:mt-2">Below 2% required for all tiers</p>
                                <span className="pending mt-1 lg:mt-2">Target: Below 2%</span>
                            </div>
                        </div>
                        <div className="w-full sm:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-1/5 p-1.5 2xl:p-2.5">
                            <div className="space-y-1.5 md:space-y-2.5">
                                <div className="bg-white border border-l3 rounded-xl py-2 lg:py-3 px-3 lg:px-4 xl:px-5 h-full">
                                    <div className="flex items-center justify-between">
                                        <h6 className="text-14 font-semibold text-g1">Your #</h6>
                                        <span className="block text24 font-semibold text-g1">0</span>
                                    </div>
                                </div>
                                <div className="bg-white border border-l3 rounded-xl py-2 lg:py-3 px-3 lg:px-4 xl:px-5 h-full">
                                    <div className="flex items-center justify-between">
                                        <h6 className="text-14 font-semibold text-g1">Item Scores</h6>
                                        <span className="block text24 font-semibold text-g1">0</span>
                                    </div>
                                </div>
                                <div className="bg-white border border-l3 rounded-xl py-2 lg:py-3 px-3 lg:px-4 xl:px-5 h-full">
                                    <div className="flex items-center justify-between">
                                        <h6 className="text-14 font-semibold text-g1">Total Score (rounded)</h6>
                                        <span className="block text24 font-semibold text-g1">0 <span className="text-g7">/10</span></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 mt-1.5">
                        <span className="icon-download text-g1 text-[20px]"></span>
                        <p className="text-14 md:text-16 font-normal text-g1 ">You can download bookings in excel here for the above week</p>
                    </div>
                </div>

                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-2.5">
                    <h6 className="text20 text-g1 font-semibold">Score and Status</h6>
                    <div className="border border-[#FF7B43] bg-[#FFF5ED] rounded-md py-1 px-2.5 lg:px-4">
                        <div className="flex items-center space-x-2.5">
                            <span className="icon-error text-[#FF7B43] text-[20px]"></span>
                            <span className="text-[#FF7B43] text-14 font-normal">This status is updated every week. So you have to ensure that you take maximum bookings this week and deliver great services in each of them so next week you can be an Exclusive or Preferred Partner and earn up to 12 times more. Exclusive/Preferred Partners also enjoy getting notified on WhatsApp for new bookings.</span>
                        </div>
                    </div>
                    {/* CustomTable Set Score and Status */}
                    <CustomTable columns={ScoreAndStatusColumns} data={ScoreAndStatusData} isPagination={false} />
                </div>

                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-2.5">
                    <div className="flex flex-wrap items-center">
                        <div>
                            <h6 className="text20 text-g1 font-semibold">Your Inventory: 0</h6>
                            <p className="text-12 md:text-14 font-normal text-g6 mt-1.5">Inventory is calculated based on how many # of bookings you have done in the last 4 weeks and how many bookings per vehicle you have done for the same period</p>
                        </div>
                        <div className="ml-auto">
                            <button className="btn_primary flex items-center space-x-1" onClick={() => navigate('../manage-vehicles/add-edit')}>
                                <span className="icon-add"></span>
                                <span>Add New Vehicle</span>
                            </button>
                        </div>
                    </div>
                    {/* CustomTable Set Inventory */}
                    <CustomTable columns={InventoryColumns} data={InventoryData} isPagination={false} />
                </div>

                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <h6 className="text20 font-semibold text-g1">Your Prior Weeks Performance</h6>

                    {/* CustomTable Set Weeks Performance */}
                    <CustomTable columns={weeksPerformanceColumns} data={weeksPerformanceData} isPagination={false} />
                </div>
            </div>

        </>
    )
}

export default YourPerformance