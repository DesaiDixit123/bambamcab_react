import React from 'react'

const CancellationPolicy = ({ isClose }) => {
    return (
        <>
            <div className="fixed h-screen inset-0 bg-[#0B1727]/30 backdrop-blur-sm py-10 px-8 z-50 flex overflow-y-auto">
                <div className="bg-white w-full max-w-[600px] rounded-xl lg:rounded-2xl 2xl:rounded-[30px] p-3.5 lg:p-5 m-auto">
                    <div className="flex items-center justify-between mb-3.5 lg:mb-5">
                        <h2 className="text-g1 text24 font-semibold">Cancellation & Penalty Policy</h2>
                        <span className="icon-close_fill text-[24px] text-[#B01212] cursor-pointer" onClick={() => isClose(false)}></span>
                    </div>
                    <div className="w-full overflow-x-auto mb-3.5 lg:mb-5">
                        <h6 className='text-g1 text-16 font-semibold'>1. General Guidelines</h6>
                        <ul className='list-disc ml-8'>
                            <li className='text-14 text-g6'>Vendors are expected to <span className='text-g1'>honor all confirmed bookings</span> once accepted.</li>
                            <li className='text-14 text-g6'>Cancellations disrupt customer trust and will attract penalties as per the rules below.</li>
                            <li className='text-14 text-g6'>Penalty charges are <span className='text-g1'>automatically deducted</span> from the vendor’s upcoming payouts.</li>
                        </ul>
                    </div>
                    <div className="w-full overflow-x-auto mb-3.5 lg:mb-5">
                        <h6 className='text-g1 text-16 font-semibold'>2. Cancellation Penalties</h6>
                        <div className="w-full overflow-x-auto mb-3.5 lg:mb-5 custom_table">
                            <table className="w-full border-collapse border border-l3">
                                <thead>
                                    <tr>
                                        <th>Category</th>
                                        <th>Penalty Amount</th>
                                        <th>Description</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>More than 24 hours</td>
                                        <td>₹0</td>
                                        <td>Free cancellation</td>
                                    </tr>
                                    <tr>
                                        <td>6 - 24 hours</td>
                                        <td>₹100</td>
                                        <td>Deducted from vendor earnings</td>
                                    </tr>
                                    <tr>
                                        <td>Less than 6 hours</td>
                                        <td>₹200</td>
                                        <td>Higher penalty due to late cancellation</td>
                                    </tr>
                                    <tr>
                                        <td>After trip start time</td>
                                        <td>₹250</td>
                                        <td>Considered a critical violation</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="w-full overflow-x-auto mb-3.5 lg:mb-5">
                        <h6 className='text-g1 text-16 font-semibold'>3. Special Cases (No Penalty)</h6>
                        <ul className='list-disc ml-8'>
                            <li className='text-14 text-g1'>Customer Requested Cancellation <span className='text-g6'>- If cancellation is initiated by the customer.</span>  </li>
                            <li className='text-14 text-g1'>Force Majeure Events <span className='text-g6'>- Natural calamities, strikes, or unavoidable emergencies (must be reported with valid proof).</span></li>
                            <li className='text-14 text-g1'>System/Technical Errors <span className='text-g6'>- If cancellation occurs due to BamBam platform issues.</span></li>
                        </ul>
                    </div>
                    <div className="w-full overflow-x-auto mb-3.5 lg:mb-5">
                        <h6 className='text-g1 text-16 font-semibold'>4. Repeated Cancellations</h6>
                        <ul className='list-disc ml-8'>
                            <li className='text-14 text-g6'>More than <span className='text-g1'>3 late cancellations in a month</span> may result in:</li>
                            <ul className='list-disc ml-8'>
                                <li className='text-14 text-g6'>Temporary account suspension (up to 7 days).</li>
                                <li className='text-14 text-g6'>Reduced booking priority.</li>
                                <li className='text-14 text-g6'>Permanent suspension for repeated violations.</li>
                            </ul>
                        </ul>
                    </div>
                    <div className="w-full overflow-x-auto mb-3.5 lg:mb-5">
                        <h6 className='text-g1 text-16 font-semibold'>5. Communication Requirement</h6>
                        <ul className='list-disc ml-8'>
                            <li className='text-14 text-g6'>Vendors must <span className='text-g1'>provide a valid cancellation reason</span> each time.</li>
                            <li className='text-14 text-g6'>Misuse of “Other Reason” may be flagged for review by BamBam Admin.</li>
                        </ul>
                    </div>
                    <div className="w-full overflow-x-auto mb-3.5 lg:mb-5">
                        <h6 className='text-g1 text-16 font-semibold'>6. Refund & Payout Adjustment</h6>
                        <ul className='list-disc ml-8'>
                            <li className='text-14 text-g6'>Customer refunds (if applicable) will be handled directly by BamBam.</li>
                            <li className='text-14 text-g6'>Vendor payout will be adjusted <span className='text-g1'>after deducting penalties.</span></li>
                            <li className='text-14 text-g6'>Deductions will reflect in the <span className='text-g1'>Earnings Vault &gt; Penalty Deductions</span> section.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CancellationPolicy