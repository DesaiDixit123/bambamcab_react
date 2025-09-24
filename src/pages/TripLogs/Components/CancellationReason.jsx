import { Formik } from 'formik';
import React, { useState } from 'react'
import * as Yup from 'yup'
import CancellationPolicy from './CancellationPolicy';

const CancellationReason = ({ isClose }) => {
    const [isViewPolicy, setIsViewPolicy] = useState(false)
    const reasons = [
        "Driver is not available",
        "Vehicle is not available",
        "Unexpected traffic or road conditions",
        "Customer requested cancellation",
        "Payment issue",
        "Force Majeure event",
        "Driver is unwell",
        "Other Reason"
    ];
    const initialValue = {
        reason: "",
        description: "",
    }


    const handleSubmit = (values) => {
        console.log('values', values)
    }
    return (
        <>
            <Formik initialValues={initialValue} onSubmit={handleSubmit}>
                {({ setFieldValue, values }) => (
                    <div className="fixed h-screen inset-0 bg-[#0B1727]/30 backdrop-blur-sm py-10 px-8 z-50 flex overflow-y-auto">
                        <div className="bg-white w-full max-w-[600px] rounded-xl lg:rounded-2xl 2xl:rounded-[30px] p-3.5 lg:p-5 m-auto">
                            <div className="flex items-center justify-between mb-3.5 lg:mb-5">
                                <h2 className="text-g1 text24 font-semibold">Share Your Cancellation Reason</h2>
                                <span className="icon-close_fill text-[24px] text-[#B01212] cursor-pointer" onClick={() => isClose(false)}></span>
                            </div>
                            <div className="w-full overflow-x-auto mb-3.5 lg:mb-5">
                                <p className='text-g6 text-14 lg:text-16 font-normal'>We're sorry to see you go. Please tell us why you're cancelling the trip so we can improve our service.</p>
                            </div>
                            <div className='w-full mb-3.5 lg:mb-5 border border-l2 rounded-2xl p-4'>
                                <div className='space-y-2'>
                                    {reasons.map((reason, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <span className="text-16 text-g6">{reason}</span>
                                            <div className="w-max relative">
                                                <input
                                                    type="radio"
                                                    name="registerType"
                                                    id={`radio-${index}`}
                                                    value={reason}
                                                    onChange={(e) => setFieldValue("reason", e.target.value)}
                                                    className="absolute inset-0 w-full h-full opacity-0 z-10"
                                                />
                                                <div className="radio anim">
                                                    <span className="anim"></span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className='w-full mb-3.5 lg:mb-5'>
                                <label className="label">Description</label>
                                <textarea type="text" rows="2" className="input" value={values?.message} onChange={(e) => setFieldValue("message", e.target.value)} placeholder="Description"></textarea>
                            </div>
                            <div className="mt-4 md:mt-6 lg:mt-8 text-center">
                                <button type='submit' className="relative w-max inline-block btn_primary">Confirm Cancellation</button>
                            </div>
                            <div className="my-4 md:mt-6 text-center">
                                <span className='cursor-pointer underline text-primary font-semibold text-16' onClick={() => setIsViewPolicy(true)}>View Cancellation Policy</span>
                            </div>
                        </div>
                    </div>
                )}
            </Formik>
            {isViewPolicy && <CancellationPolicy isClose={() => setIsViewPolicy(false)} />}
        </>
    )
}

export default CancellationReason