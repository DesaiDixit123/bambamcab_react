import React from 'react'

const BookingResponseDetails = ({ isClose }) => {
    const handleConfirm = () => {
        isClose(true)
    }
    return (
        <>
            <div className="fixed h-screen inset-0 bg-[#0B1727]/30 backdrop-blur-sm py-10 px-8 z-50 flex overflow-y-auto">
                <div className="bg-white w-full max-w-[800px] rounded-xl lg:rounded-2xl 2xl:rounded-[30px] p-3.5 lg:p-5 m-auto">
                    <div className="flex items-center justify-between mb-3.5 lg:mb-5">
                        <h2 className="text-g1 text24 font-semibold">Booking Response Details # 8626965</h2>
                        <span className="icon-close_fill text-[24px] text-[#B01212] cursor-pointer" onClick={() => isClose(false)}></span>
                    </div>
                    <div className="w-full overflow-x-auto mb-3.5 lg:mb-5 custom_table">
                        <table className="w-full border-collapse border border-l3">
                            <tbody>
                                <tr>
                                    <td style={{ backgroundColor: "#f9fafd" }}>Trip</td>
                                    <td style={{ backgroundColor: "#f9fafd" }}>
                                        <span className="block text-primary text-12 lg:text-14 font-semibold">Surat ➝ Bangalore,</span>
                                        <div className="flex flex-wrap items-center space-x-1.5">
                                            <span className="text-g1 text-12 lg:text-14 font-semibold">One way</span>
                                            <span className="text-g7 text-12 lg:text-14 font-normal">For Wagon R or Equivalent</span>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Pickup Location</td>
                                    <td>
                                        <span className="text-g1 font-semibold text-12 lg:text-14">14/06/25</span>
                                        <span className="text-12 lg:text-14 font-normal text-g6"> At Dhs Hospital, Sunrise Park, Gurukul</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ background: "#f9fafd" }}>Drop Location</td>
                                    <td style={{ background: "#f9fafd" }}>
                                        <span className="text-g1 font-semibold text-12 lg:text-14">Golden City - Neelbad, Golden City - Neelbad,Neelbad, </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="flex items-center space-x-1.5 mb-3.5 lg:mb-5">
                        <input type="checkbox" />
                        <span className="text-g6 text-12 lg:text-14 font-normal">I am interested in this trip and will comply with all the terms and conditions of bambam.</span>
                    </div>
                    <div className="w-full overflow-x-auto mb-3.5 lg:mb-5 custom_table">
                        <table className="w-full border-collapse border border-l3">
                            <thead>
                                <tr>
                                    <th colSpan="2" style={{ textAlign: "center", backgroundColor: "#D8E2EF" }}>Special Service</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <span className="text-g1 font-semibold text-12 lg:text-14">Cab with Luggage Carrier</span>
                                    </td>
                                    <td>
                                        <span className="text-g1 font-semibold text-12 lg:text-14">₹ 208</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td colSpan="2">
                                        <div className="flex items-center space-x-2">
                                            <input type="checkbox" />
                                            <span className="text-g6 text-12 lg:text-14 font-normal"><span>I have understood the requirement and i will assign the driver and vehicle accordingly.</span>
                                                <span className="text-g1 block">In case I fail to deliver this, I agree to pay a penalty of double the special request fee.</span>
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="w-full overflow-x-auto mb-3.5 lg:mb-5 custom_table">
                        <table className="w-full border-collapse border border-l3">
                            <thead>
                                <tr>
                                    <th colSpan="3" className="bg-l2" style={{ textAlign: "center", backgroundColor: "#D8E2EF" }}>Penalties</th>
                                </tr>
                                <tr>
                                    <th>Category</th>
                                    <th>Description</th>
                                    <th>Penalty</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <span className="text-g1">Unallocation</span>
                                    </td>
                                    <td>
                                        <span>Penalty If Booking Is Unallocated By You</span>
                                    </td>
                                    <td>
                                        <span className="text-g1">Up To ₹2000</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <span className="text-g1">Assignment</span>
                                    </td>
                                    <td>
                                        <span>Penalty If Driver Is Not Assigned/Not Assigned On Time By You</span>
                                    </td>
                                    <td>
                                        <span className="text-g1">Up To ₹500</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <span className="text-g1">On Time/App Related</span>
                                    </td>
                                    <td>
                                        <span>Penalty For Driver Not Reaching On Time/If The App Is Not Used</span>
                                    </td>
                                    <td>
                                        <span className="text-g1">Up To ₹500</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td colSpan={3}>
                                        <div className="flex items-center space-x-2">
                                            <input type="checkbox" />
                                            <span className="text-g6 text-12 lg:text-14 font-normal">I acknowledge and agree to the above penalties in case of any non-compliance or delays from my side.</span>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="w-full max-w-[115px] mx-auto">
                        <button className="btn_primary" onClick={handleConfirm}>Confirm</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BookingResponseDetails