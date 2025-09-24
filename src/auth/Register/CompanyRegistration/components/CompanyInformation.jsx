import { ErrorMessage, Field, Form, Formik } from 'formik'
import React, { useState } from 'react'
import * as Yup from 'yup'
import { ADDRESS_VALIDATION, COMPANY_NAME_VALIDATION, CONFIRM_PASSWORD_VALIDATION, CONTACT_PERSON_IMAGE_VALIDATION, EMAIL_REGEX, EMAIL_VALIDATION, FLEET_SIZE_VALIDATION, INVALID_CONFIRM_PASSWORD_VALIDATION, INVALID_EMAIL_VALIDATION, INVALID_MOBILE_VALIDATION, INVALID_PASSWORD_VALIDATION, MOBILE_REGEX, MOBILE_VALIDATION, NAME_VALIDATION, PASSWORD_REGEX, PASSWORD_VALIDATION, USERNAME_VALIDATION } from '../../../../common/ErrorMessageCommon'
import { assets } from '../../../../assets/images/assets'
import { imageArray } from '../../../../common/CommonArray'
import { handleChangeImage } from '../../../../common/GlobalFunction'
import PhoneInput from 'react-phone-input-2'

const CompanyInformation = ({ onNext }) => {
  const [showPass, setShowPass] = useState(false)
  const [cShowPass, setCShowPass] = useState(false)
  const initialValues = {
    name: '',
    compnyname: '',
    image: '',
    username: '',
    password: '',
    confirmpassword: '',
    mobile: "",
    email: "",
    address: "",
    fleetSize: '',
  }
  const validationSchema = Yup.object().shape({
    name: Yup.string().required(NAME_VALIDATION),
    compnyname: Yup.string().required(COMPANY_NAME_VALIDATION),
    image: Yup.string().required(CONTACT_PERSON_IMAGE_VALIDATION),
    username: Yup.string().required(USERNAME_VALIDATION),
    password: Yup.string().required(PASSWORD_VALIDATION).matches(PASSWORD_REGEX, INVALID_PASSWORD_VALIDATION),
    confirmpassword: Yup.string().required(CONFIRM_PASSWORD_VALIDATION).oneOf([Yup.ref('password'), null], INVALID_CONFIRM_PASSWORD_VALIDATION),
    mobile: Yup.string().required(MOBILE_VALIDATION).matches(MOBILE_REGEX, INVALID_MOBILE_VALIDATION),
    email: Yup.string().required(EMAIL_VALIDATION).matches(EMAIL_REGEX, INVALID_EMAIL_VALIDATION),
    address: Yup.string().required(ADDRESS_VALIDATION),
    fleetSize: Yup.string().required(FLEET_SIZE_VALIDATION),
  })
  return (
    <>
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onNext}>
        {({ setFieldValue, values }) => (
          <Form>
            <div className="flex flex-wrap items-start -mx-2.5 pt-3.5 lg:pt-5 xl:pt-7 border-t border-l2">
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Upload Contact Person Photo <span className="text-[#FF3B30]">*</span></label>
                <div className="input flex items-center justify-between">
                  <div className="flex items-center space-x-2 truncate">
                    <img src={assets.PDF} alt='pdf' />
                    {values.image ? (<p className='text-12 md:text-14 2xl:text-16 text-g1 truncate '>{values.image.name}</p>
                    ) : (<p className='text-12 md:text-14 2xl:text-16 text-g7 truncate' >Upload</p>)}
                  </div>
                  <div className="relative">
                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='image' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'image')} />
                    <span className='text-12 md:text-14 2xl:text-16 underline cursor-pointer text-primary text-nowrap'>Choose File</span>
                  </div>
                </div>
                <ErrorMessage name="image" component="span" className="error text-red-500 " />
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Company Name <span className="text-[#FF3B30]">*</span></label>
                <Field type="text" name="compnyname" className="input" placeholder="Enter Company Name" />
                <ErrorMessage name="compnyname" component="span" className="error text-red-500" />
              </div>
              <div className="w-full p-2.5 relative">
                <label className="label">Contact Person Name <span className="text-[#FF3B30]">*</span></label>
                <Field type="text" name="name" className="input" placeholder="Enter Contact Person Name" />
                <ErrorMessage name="name" component="span" className="error text-red-500 " />
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Phone Number <span className="text-[#FF3B30]">*</span></label>
                <div className="input phone-input">
                  <PhoneInput name="mobile" value={values.country_code + values.mobile} onChange={(phone, countryData) => {
                    setFieldValue("mobile", phone.slice(countryData.dialCode.length));
                    setFieldValue("country_code", `+${countryData.dialCode}`);
                    setFieldValue("country_wise_contact", { ...countryData, localFormate: phone, withoutDialCode: phone.slice(countryData.dialCode.length), });
                  }} country={"in"} inputProps={{ name: "mobile", required: true, }} />
                </div>
                <ErrorMessage name="mobile" component="span" className="error text-red-500" />
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Email <span className="text-[#FF3B30]">*</span></label>
                <Field type="text" name="email" className="input" placeholder="Enter Email" />
                <ErrorMessage name="email" component="span" className="error text-red-500" />
              </div>
              <div className="w-full p-2.5 relative">
                <label className="label">Address <span className="text-[#FF3B30]">*</span></label>
                <Field type="text" name="address" className="input" placeholder="Enter Address" />
                <ErrorMessage name="address" component="span" className="error text-red-500" />
              </div>
              <div className="w-full p-2.5 relative">
                <label className="label">Fleet Size <span className="text-[#FF3B30]">*</span></label>
                <Field type="text" name="fleetSize" className="input" placeholder="Enter Fleet Size" />
                <ErrorMessage name="fleetSize" component="span" className="error text-red-500" />
              </div>
              <div className="w-full p-2.5 relative">
                <label className="label">User Name <span className="text-[#FF3B30]">*</span></label>
                <Field type="text" name="username" className="input" placeholder="Enter User Name" />
                <ErrorMessage name="username" component="span" className="error text-red-500 " />
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <div className="relative">
                  <label className="label">Password <span className="text-[#FF3B30]">*</span></label>
                  <div className="relative">
                    <Field type={showPass ? "text" : "password"} name="password" className="input" placeholder="Enter  Password" />
                    <span className="icon-eye text-[20px] text-g7 absolute top-1/2 -translate-y-1/2 right-5 cursor-pointer" onClick={() => setShowPass(!showPass)}></span>
                  </div>
                  <ErrorMessage name="password" component={'span'} className='text-red-500 error -bottom-2' />
                </div>
                <div className="pt-2  text-14 text-g7"><span className='text-red-500'>Password Hint :</span> Password must contain at least 8 characters, including an uppercase letter, a number, and a special character (e.g., !, @, #).</div>
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Confirm Password <span className="text-[#FF3B30]">*</span></label>
                <div className="relative">
                  <Field type={cShowPass ? "text" : "password"} name="confirmpassword" className="input" placeholder="Enter Confirm Password" />
                  <span className="icon-eye text-[20px] text-g7 absolute top-1/2 -translate-y-1/2 right-5 cursor-pointer" onClick={() => setCShowPass(!cShowPass)}></span>
                </div>
                <ErrorMessage name="confirmpassword" component={'span'} className='text-red-500 error' />
              </div>
            </div>
            <div className="text-center mt-6 lg:mt-8 xl:mt-10">
              <button type='submit' className="btn_primary w-full max-w-[470px]">Next</button>
            </div>
          </Form >
        )}
      </Formik >
    </>
  )
}

export default CompanyInformation