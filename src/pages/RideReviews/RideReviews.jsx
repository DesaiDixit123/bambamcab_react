import React, { useEffect, useRef, useState } from 'react'
import Header from '../../components/Header'
import { Calendar } from 'primereact/calendar'
import { Dropdown } from 'primereact/dropdown'
import { Ratings } from '../../common/CommonArray'
import moment from 'moment'
import Rating from '@mui/material/Rating'
import CustomTable from '../../components/CustomTable'
import { assets } from '../../assets/images/assets'
import { useNavigate } from 'react-router-dom'
import { OverlayPanel } from 'primereact/overlaypanel';
import RatingPopup from './Components/RatingPopup'

const RideReviews = () => {
    const op = useRef(null);
    const navigate = useNavigate()
    const [selectedRating, setSelectedRating] = useState("")
    const [selectedDate, setSelectedDate] = useState("")
    const [search, setSearch] = useState("")

    //    Customer Feedback Data
    const CustomerFeedbackData = [
        { name: 'Excellent', overallRating: 0 },
        { name: 'Good', overallRating: 0 },
        { name: 'Average', overallRating: 0 },
        { name: 'Poor', overallRating: 0 },
    ]
    const CustomerFeedbackColumns = [
        { key: 'name', label: '' },
        { key: 'Overall', label: 'Overall', renderCell: (key, row) => row?.overallRating },
    ]

    // Ride Reviews Data
    const RideReviewsData = [
        { id: 1 }
    ]
    const RideReviewsColumns = [
        { key: 'date', label: 'Date', renderCell: (key, row) => row?.date ? moment(row.date).format("DD/MM/YYYY") : "-" },
        { key: 'bookingID', label: 'Booking ID', renderCell: (key, row) => row?.bookingID || "-" },
        { key: 'reviewerName', label: 'Reviewer Name', renderCell: (key, row) => row?.bookingType || "-" },
        { key: 'ratings', label: 'Ratings', renderCell: (key, row) => <div className="flex items-center justify-between"><Rating name="read-only" value={row.rating} readOnly />  <span className='icon-info text-20 text-g7 ml-2' onClick={(e) => op.current.toggle(e)}></span> <OverlayPanel ref={op}><RatingPopup /></OverlayPanel></div> || "-" },
        { key: 'reviewCategory', label: 'Review Category', renderCell: (key, row) => row?.pickupDateTime || "-" },
        { key: 'reviewDescription', label: 'Review Description', renderCell: (key, row) => row?.returnDateTime || "-" },
        { key: 'actions', label: 'Actions', renderCell: (key, row) => <div className='space-x-2 flex items-center'><span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1 cursor-pointer" onClick={() => navigate(`./details/${row.id}`)}></span></div> },
    ]

    const GetRideReviews = (page = 1, limit = 10) => {
        const payload = {
            page: page,
            limit: limit,
            date: selectedDate || "",
            rating: selectedRating || "",
            search: search || ""
        }
    }


    useEffect(() => { GetRideReviews() }, [selectedDate, selectedRating, search])

    return (
        <>
            <Header name={"Ride Reviews"} />
            <div className="pb-5 px-6">
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <h6 className="text20 font-semibold text-g1">Customer Feedback</h6>

                    <div className="flex flex-wrap items-stretch border-b border-l2">
                        <div className="w-full xl:w-1/3 2xl:w-1/2 flex flex-wrap">
                            <div className="w-full xs:w-1/2 xl:w-full 2xl:w-1/2 p-1.5 lg:p-2 2xl:p-3">
                                <div className="xs:border-r border-l2 h-full">
                                    <span className='text-18 md:text-20 text-g1'>Total Reviews</span>
                                    <span className='block text-g1 font-semibold text-24 md:text-28 xl:text-30'>10.0k</span>
                                </div>
                            </div>
                            <div className="w-full xs:w-1/2 xl:w-full 2xl:w-1/2 p-1.5 lg:p-2 2xl:p-3">
                                <div className="xl:border-r border-l2 h-full">
                                    <span className='text-18 md:text-20 text-g1'>Average Rating</span>
                                    <div className="flex items-center space-x-2">
                                        <span className='block text-g1 font-semibold text-24 md:text-28 xl:text-30'>4.0</span>
                                        <Rating name="read-only" value={4} readOnly className='rating-star' />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full xs:w-2/3 xl:w-2/3 2xl:w-1/2  p-1.5 lg:p-2 2xl:p-3">
                            <div className="flex flex-wrap items-center w-full">
                                <div className="space-x-3 order-2 md:order-1 flex items-center w-full md:w-auto">
                                    <span className='icon-star-fill text-20 text-[#12724A]'></span>
                                    <span className='text-18 font-semibold text-g1'>5</span>
                                    <span className='w-[300px] h-2 rounded-full bg-[#D9D9D9] block'>
                                        <span className='bg-[#12724A] w-full block h-full rounded-full'></span>
                                    </span>
                                </div>
                                <div className='order-1 w-full md:w-auto md:ml-2 flex items-center justify-between'>
                                    <span className='text-18 font-semibold text-g1 order-2 md:order-1'>2.0k</span>
                                    <span className='text-14 font-normal text-g7 order-1 md:order-2 md:ml-2 text-nowrap'>How was your trip Experience?</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center w-full">
                                <div className="space-x-3 order-2 md:order-1 flex items-center w-full md:w-auto">
                                    <span className='icon-star-fill text-20 text-[#FEBC2F]'></span>
                                    <span className='text-18 font-semibold text-g1'>4</span>
                                    <span className='w-[300px] h-2 rounded-full bg-[#D9D9D9] block'>
                                        <span className='bg-[#FEBC2F] w-3/4 block h-full rounded-full'></span>
                                    </span>
                                </div>
                                <div className='order-1 w-full md:w-auto md:ml-2 flex items-center justify-between'>
                                    <span className='text-18 font-semibold text-g1 order-2 md:order-1'>1.0k</span>
                                    <span className='text-14 font-normal text-g7 order-1 md:order-2 md:ml-2'>Driver</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center w-full">
                                <div className="space-x-3 order-2 md:order-1 flex items-center w-full md:w-auto">
                                    <span className='icon-star-fill text-20 text-[#0088FF]'></span>
                                    <span className='text-18 font-semibold text-g1'>3</span>
                                    <span className='w-[300px] h-2 rounded-full bg-[#D9D9D9] block'>
                                        <span className='bg-[#0088FF] w-1/2 block h-full rounded-full'></span>
                                    </span>
                                </div>
                                <div className='order-1 w-full md:w-auto md:ml-2 flex items-center justify-between'>
                                    <span className='text-18 font-semibold text-g1 order-2 md:order-1'>500</span>
                                    <span className='text-14 font-normal text-g7 order-1 md:order-2 md:ml-2'>Vehicle</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center w-full">
                                <div className="space-x-3 order-2 md:order-1 flex items-center w-full md:w-auto">
                                    <span className='icon-star-fill text-20 text-[#FF8D28]'></span>
                                    <span className='text-18 font-semibold text-g1'>2</span>
                                    <span className='w-[300px] h-2 rounded-full bg-[#D9D9D9] block'>
                                        <span className='bg-[#FF8D28] w-1/4 block h-full rounded-full'></span>
                                    </span>
                                </div>
                                <div className='order-1 w-full md:w-auto md:ml-2 flex items-center justify-between'>
                                    <span className='text-18 font-semibold text-g1 order-2 md:order-1'>200</span>
                                    <span className='text-14 font-normal text-g7 order-1 md:order-2 md:ml-2'>Punctuality</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center w-full">
                                <div className="space-x-3 order-2 md:order-1 flex items-center w-full md:w-auto">
                                    <span className='icon-star-fill text-20 text-[#FF383C]'></span>
                                    <span className='text-18 font-semibold text-g1'>1</span>
                                    <span className='w-[300px] h-2 rounded-full bg-[#D9D9D9] block'>
                                        <span className='bg-[#FF383C] w-[5%] block h-full rounded-full'></span>
                                    </span>
                                </div>
                                <div className='order-1 w-full md:w-auto md:ml-2 flex items-center justify-between'>
                                    <span className='text-18 font-semibold text-g1 order-2 md:order-1'>0k</span>
                                    <span className='text-14 font-normal text-g7 order-1 md:order-2 md:ml-2'>Comfort & Safety</span>
                                </div>
                            </div>
                        </div>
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
                        <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[150px] p-1.5">
                            <Dropdown value={selectedRating} onChange={(e) => setSelectedRating(e.target.value)} options={[{ label: "All", value: "" }, ...Ratings]} optionLabel="label" optionValue='value' placeholder="Rating" className="w-full flex input_sub" />
                        </div>
                        <div className="w-full xs:w-1/2 md:w-1/3 xl:w-1/4 2xl:w-[212px] p-1.5">
                            <Calendar value={selectedDate} onChange={(e) => setSelectedDate(e.value)} dateFormat="dd/mm/yy" showIcon className='input_sub w-full flex' placeholder='End Date' />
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

                    {/* Reviews Table */}
                    <CustomTable data={RideReviewsData} columns={RideReviewsColumns} isPagination={true} totalRecords={0} handlePageChange={GetRideReviews} />
                </div>
            </div>
        </>
    )
}

export default RideReviews