import React from 'react'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'

const BankDetails = ({ onNext }) => {
    const initialValues = {
        bankName: "",
        accountHolderName: "",
        accountNumber: "",
        ifscCode: ""
    }
    const validationSchema = Yup.object().shape({
        bankName: Yup.string().required("Bank Name is Required"),
        accountHolderName: Yup.string().required("Account Holder Name is Required"),
        accountNumber: Yup.string().required("Account Number is Required"),
        ifscCode: Yup.string().required("IFSC Code is Required")
    })
    const handleSubmit = (values) => {
        console.log(values)
        onNext()
    }
    return (
        <>
            <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                {() => (
                    <Form>
                        <div className="flex flex-wrap items-center -mx-2.5 pt-3.5 lg:pt-5 xl:pt-7 border-t border-l2">
                            <div className="w-full p-2.5 relative">
                                <label className="label">Bank Name <span className="text-[#FF3B30]">*</span></label>
                                <Field name="bankName" type="text" className="input" placeholder="Enter Bank Name" />
                                <ErrorMessage name="bankName" component="span" className="error text-red-500" />
                            </div>
                            <div className="w-full p-2.5 relative">
                                <label className="label">Account Holder Name <span className="text-[#FF3B30]">*</span></label>
                                <Field name="accountHolderName" type="text" className="input" placeholder="Enter Account Holder Name" />
                                <ErrorMessage name="accountHolderName" component="span" className="error text-red-500" />
                            </div>
                            <div className="w-full p-2.5 relative">
                                <label className="label">Account Number <span className="text-[#FF3B30]">*</span></label>
                                <Field name="accountNumber" type="text" className="input" placeholder="Enter Account Number" />
                                <ErrorMessage name="accountNumber" component="span" className="error text-red-500" />
                            </div>
                            <div className="w-full p-2.5 relative">
                                <label className="label">IFSC Code <span className="text-[#FF3B30]">*</span></label>
                                <Field name="ifscCode" type="text" className="input" placeholder="Enter IFSC Code" />
                                <ErrorMessage name="ifscCode" component="span" className="error text-red-500" />
                            </div>
                        </div>
                        <div className="text-center mt-6 lg:mt-8 xl:mt-10">
                            <button className="btn_primary w-full max-w-[470px]" type='submit'>Next</button>
                        </div>
                    </Form>
                )}
            </Formik>
        </>
    )
}

export default BankDetails