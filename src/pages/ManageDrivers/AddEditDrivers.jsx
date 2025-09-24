import React from 'react'
import Header from '../../components/Header'
import { imageArray } from '../../common/CommonArray'
import { handleChangeImage, handleDeleteImage } from '../../common/GlobalFunction'
import * as Yup from 'yup'
import { DATE_BIRTH_VALIDATION, DL_IMAGE_VALIDATION, DL_ISSUE_VALIDATION, DL_NUMBER_VALIDATION, DL_VALIDITY_VALIDATION, DRIVER_IMAGE_VALIDATION, INVALID_MOBILE_VALIDATION, LANGUAGE_KNOWN_VALIDATION, MOBILE_REGEX, MOBILE_VALIDATION, NAME_VALIDATION, VEHICLE_TYPE_VALIDATION } from '../../common/ErrorMessageCommon'
import { assets } from '../../assets/images/assets'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { Calendar } from 'primereact/calendar'
import { MultiSelect } from 'primereact/multiselect';
import PhoneInput from 'react-phone-input-2'
import { Link, useParams } from 'react-router-dom'

const AddEditDrivers = () => {
    const { id } = useParams()
    const Vehicles = [{ label: "Sedan", value: "Sedan" }, { label: "SUV", value: "SUV" }, { label: "Hatchback", value: "Hatchback" }, { label: "MUV", value: "MUV" }]
    const Languages = [{ label: "Gujarati", value: "Gujarati" }, { label: "Hindi", value: "Hindi" }, { label: "English", value: "English" }]
    const initialValues = {
        dimage: "",
        dlimage: "",
        dname: "",
        mobile: "",
        dob: "",
        dlnumber: "",
        dlissuedate: "",
        dlvalidity: "",
        language: "",
        vehicle: ""
    }
    const handleValidationSchema = Yup.object().shape({
        dimage: Yup.string().required(DRIVER_IMAGE_VALIDATION),
        dlimage: Yup.string().required(DL_IMAGE_VALIDATION),
        dname: Yup.string().required(NAME_VALIDATION),
        mobile: Yup.string().required(MOBILE_VALIDATION).matches(MOBILE_REGEX, INVALID_MOBILE_VALIDATION),
        dob: Yup.string().required(DATE_BIRTH_VALIDATION),
        dlnumber: Yup.string().required(DL_NUMBER_VALIDATION),
        dlissuedate: Yup.string().required(DL_ISSUE_VALIDATION),
        dlvalidity: Yup.string().required(DL_VALIDITY_VALIDATION),
        language: Yup.array().of(Yup.string()).min(1, LANGUAGE_KNOWN_VALIDATION).required(LANGUAGE_KNOWN_VALIDATION),
        vehicle: Yup.array().of(Yup.string()).min(1, VEHICLE_TYPE_VALIDATION).required(VEHICLE_TYPE_VALIDATION),
    })
    const handleFormSubmit = (values) => {
    }
    return (
        <>
            <Header name={"Manage Drivers"} />
            <Formik initialValues={initialValues} validationSchema={handleValidationSchema} onSubmit={handleFormSubmit}>
                {({ values, setFieldValue }) => (
                    <Form>
                        <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                            <div className="flex items-center justify-between">
                                <h6 className='text20 font-semibold text-g1'>{id ? "Edit" : "Add"} Driver</h6>
                                <div className="flex space-x-2">
                                    <Link className='btn_primary w-auto flex items-center space-x-1'  to={`../manage-drivers`}>
                                        <span className='icon-left text-[18px] lg:text-[20px] xl:text-[24px]'></span>
                                        <span>Back</span>
                                    </Link>
                                    <button type='submit' className='btn_primary w-auto'>Save</button>
                                </div>
                            </div>
                            <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                                <div className="flex flex-wrap items-center -mx-2.5">
                                    <div className="w-full sm:w-1/2 2xlw-1/3 p-2.5">
                                        <div className="flex items-center">
                                            <div className="p-1.5 xl:p-2.5 relative">
                                                <label className="label">Driver Image <span className="text-[#FF3B30]">*</span></label>
                                                <div className="w-28 xl:w-[150px] h-28 xl:h-[150px] bg-l4 relative border border-dashed border-l2 rounded-lg lg:rounded-xl 2xl:rounded-2xl flex items-center justify-center">
                                                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='dimage' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'dimage')} />
                                                    <div className="py-2 px-4 text-center">
                                                        <span className="text-22 2xl:text-28 font-medium text-g7 icon-gallery"></span>
                                                        <span className="text-12 md:text-14 2xl:text-16 font-medium text-g7 block">Upload image here</span>
                                                    </div>
                                                </div>
                                                <ErrorMessage name="dimage" component="span" className="error text-red-500 text-nowrap" />
                                            </div>
                                            {values.dimage && <div className="p-1.5 xl:p-2.5">
                                                <div className="w-28 xl:w-[150px] h-28 xl:h-[150px] mt-3.5">
                                                    <div className="relative h-full">
                                                        <div className="w-full h-full rounded-lg 2xl:rounded-xl overflow-hidden">
                                                            <img src={assets.pan_card} className="w-full h-full object-cover" alt="ground_img" />
                                                        </div>
                                                        <div className="absolute right-2 top-2 xl:right-3 xl:top-3 w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => handleDeleteImage(setFieldValue, "dimage")}>
                                                            <span className="icon-trash text16 text-error"></span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>}
                                        </div>
                                    </div>
                                    <div className="w-full sm:w-1/2 2xlw-1/3 p-2.5">
                                        <div className="flex items-center">
                                            <div className="p-1.5 xl:p-2.5 relative">
                                                <label className="label">DL Image <span className="text-[#FF3B30]">*</span></label>
                                                <div className="w-28 xl:w-[150px] h-28 xl:h-[150px] bg-l4 relative border border-dashed border-l2 rounded-lg lg:rounded-xl 2xl:rounded-2xl flex items-center justify-center">
                                                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='dlimage' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'dlimage')} />
                                                    <div className="py-2 px-4 text-center">
                                                        <span className="text-22 2xl:text-28 font-medium text-g7 icon-gallery"></span>
                                                        <span className="text-12 md:text-14 2xl:text-16 font-medium text-g7 block">Upload image here</span>
                                                    </div>
                                                </div>
                                                <ErrorMessage name="dlimage" component="span" className="error text-red-500 text-nowrap" />
                                            </div>
                                            {values.dlimage && <div className="p-1.5 xl:p-2.5">
                                                <div className="w-28 xl:w-[150px] h-28 xl:h-[150px] mt-3.5">
                                                    <div className="relative h-full">
                                                        <div className="w-full h-full rounded-lg 2xl:rounded-xl overflow-hidden">
                                                            <img src={assets.pan_card} className="w-full h-full object-cover" alt="dl_img" />
                                                        </div>
                                                        <div className="absolute right-2 top-2 xl:right-3 xl:top-3 w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => handleDeleteImage(setFieldValue, "dlimage")}>
                                                            <span className="icon-trash text16 text-error"></span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-start -mx-2.5">
                                    <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                                        <label className="label">Driver Name <span className="text-[#FF3B30]">*</span></label>
                                        <Field type="text" name="dname" className="input rounded-[10px] xl:rounded-[20px]" placeholder="Enter Driver Name" />
                                        <ErrorMessage name="dname" component="span" className="error text-red-500" />
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                                        <label className="label">Mobile No. <span className="text-[#FF3B30]">*</span></label>
                                        <div className="input phone-input">
                                            <PhoneInput name="mobile" value={values.country_code + values.mobile} onChange={(phone, countryData) => {
                                                setFieldValue("mobile", phone.slice(countryData.dialCode.length));
                                                setFieldValue("country_code", `+${countryData.dialCode}`);
                                                setFieldValue("country_wise_contact", { ...countryData, localFormate: phone, withoutDialCode: phone.slice(countryData.dialCode.length), });
                                            }} country={"in"} inputProps={{ name: "mobile", required: true, }} />
                                        </div>
                                        <ErrorMessage name="mobile" component="span" className="error text-red-500" />
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                                        <label className="label">Date of Birth <span className="text-[#FF3B30]">*</span></label>
                                        <Calendar value={values.dob} onChange={(e) => setFieldValue("dob", e.target.value)} dateFormat="dd/mm/yy" placeholder='Select Date Of Birth' showIcon className='input w-full flex' />
                                        <ErrorMessage name="dob" component="span" className="error text-red-500" />
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                                        <label className="label">DL Number <span className="text-[#FF3B30]">*</span></label>
                                        <Field type="text" name="dlnumber" className="input rounded-[10px] xl:rounded-[20px]" placeholder="Enter DL Number" />
                                        <ErrorMessage name="dlnumber" component="span" className="error text-red-500" />
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                                        <label className="label">DL Issue Date <span className="text-[#FF3B30]">*</span></label>
                                        <Calendar value={values.dlissuedate} onChange={(e) => setFieldValue("dlissuedate", e.target.value)} dateFormat="dd/mm/yy" placeholder='Select Driving License Issue Date' showIcon className='input w-full flex' />
                                        <ErrorMessage name="dlissuedate" component="span" className="error text-red-500" />
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                                        <label className="label">DL Validity <span className="text-[#FF3B30]">*</span></label>
                                        <Calendar value={values.dlvalidity} onChange={(e) => setFieldValue("dlvalidity", e.target.value)} dateFormat="dd/mm/yy" placeholder='Select Driving License Validity' showIcon className='input w-full flex' />
                                        <ErrorMessage name="dlvalidity" component="span" className="error text-red-500" />
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                                        <label className="label">Language Known <span className="text-[#FF3B30]">*</span></label>
                                        <MultiSelect value={values.language} onChange={(e) => setFieldValue("language", e.value)} options={Languages} optionLabel="label" optionValue="value" placeholder="Select Language" className="w-full flex input" />
                                        <ErrorMessage name="language" component="span" className="error text-red-500" />
                                    </div>
                                    <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                                        <label className="label md:text-nowrap">Select Types of Vehicles Driver Can Operate <span className="text-[#FF3B30]">*</span></label>
                                        <MultiSelect value={values.vehicle} onChange={(e) => setFieldValue("vehicle", e.value)} options={Vehicles} optionLabel="label" optionValue="value" placeholder="Select Vehicle" className="w-full flex input" />
                                        <ErrorMessage name="vehicle" component="span" className="error text-red-500" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Form>)}
            </Formik>
        </>
    )

}

export default AddEditDrivers