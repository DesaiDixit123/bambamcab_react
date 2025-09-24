import React from 'react'
import { assets } from '../../assets/images/assets';
import { Link, useParams } from 'react-router-dom';
import Header from '../../components/Header';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { Dropdown } from 'primereact/dropdown';
import { Editor } from 'primereact/editor';
import { handleChangeImage, handleDeleteImage } from '../../common/GlobalFunction';
import { imageArray, TripIssue } from '../../common/CommonArray';
import * as Yup from 'yup'

const AddEditSupport = () => {
    const { id } = useParams()

    const initialValues = {
        tripIssue: "",
        image: "",
        description: ""
    }

    const handleValidationSchema = Yup.object().shape({
        tripIssue: Yup.string().required("Trip Issue is Required")
    })

    const handleSubmit = (values) => {
        console.log(values)
    }

    return (
        <>
            <Header name={"Support"} />
            <Formik initialValues={initialValues} validationSchema={handleValidationSchema} onSubmit={handleSubmit}>
                {({ values, setFieldValue }) => (
                    <Form>
                        <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                            <div className="flex items-center justify-between">
                                <h6 className='text20 font-semibold text-g1'>{id ? "Edit" : "Add"} Ticket</h6>
                                <div className="flex items-center space-x-2">
                                    <Link to={"../support"} className="btn_primary flex items-center w-auto space-x-2">
                                        <span className="icon-left text-[20px] xl:text-[24px]"></span>
                                        <span>Back</span>
                                    </Link>
                                    <button className='btn_primary w-auto'>Save</button>
                                </div>
                            </div>
                            <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                                <div className="flex flex-wrap items-center -mx-2.5">
                                    <div className="w-full p-2.5 relative">
                                        <label className="label">What is your issue about? <span className="text-[#FF3B30]">*</span></label>
                                        <Dropdown value={values.tripIssue} onChange={(e) => setFieldValue("tripIssue", e.value)} options={TripIssue} optionLabel="label" optionValue="value" placeholder="Select" className="w-full flex input" />
                                        <ErrorMessage name="tripIssue" component="span" className="error text-red-500" />
                                    </div>
                                    <div className="w-full">
                                        <div className="flex items-center flex-wrap">
                                            <div className="p-2.5 relative">
                                                <label className="label">Attach Screenshot or Photo <span className="text-[#FF3B30]">*</span></label>
                                                <div className="w-28 xl:w-[150px] h-28 xl:h-[150px] bg-l4 relative border border-dashed border-l2 rounded-lg lg:rounded-xl 2xl:rounded-2xl flex items-center justify-center">
                                                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='image' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'image')} />
                                                    <div className="py-2 px-4 text-center">
                                                        <span className="text-22 2xl:text-28 font-medium text-g7 icon-gallery"></span>
                                                        <span className="text-12 md:text-14 2xl:text-16 font-medium text-g7 block">Upload image here</span>
                                                    </div>
                                                </div>
                                                <ErrorMessage name="image" component="span" className="error text-red-500 text-nowrap" />
                                            </div>
                                            {values.image && <div className="p-2.5">
                                                <div className="w-28 xl:w-[150px] h-28 xl:h-[150px] mt-3.5">
                                                    <div className="relative h-full">
                                                        <div className="w-full h-full rounded-lg 2xl:rounded-xl overflow-hidden">
                                                            <img src={assets.pan_card} className="w-full h-full object-cover" alt="ground_img" />
                                                        </div>
                                                        <div className="absolute right-2 top-2 xl:right-3 xl:top-3 w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => handleDeleteImage(setFieldValue, "image")}>
                                                            <span className="icon-trash text16 text-error"></span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>}
                                        </div>
                                    </div>
                                    <div className="w-full p-2.5 relative">
                                        <label className="label">Share Your Thoughts Below! <span className="text-[#FF3B30]">*</span></label>
                                        <Editor value={values.description} style={{ height: '155px' }} placeholder='Enter Description' className='input text-Editor' onChange={(e) => { setFieldValue("description", e.value) }} />
                                        <ErrorMessage name='description' component="span" className='error text-red-500' />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Form>)}
            </Formik>
        </>
    )
}

export default AddEditSupport