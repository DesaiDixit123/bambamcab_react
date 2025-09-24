import React from 'react'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { AADHAAR_PAN_VALIDATION, BUSINESS_LICENSE_VALIDATION, ELECTRICITY_VALIDATION, GST_VALIDATION, OFFICE_IMAGE_VALIDATION, VISITING_VALIDATION } from '../../../../common/ErrorMessageCommon'
import { assets } from '../../../../assets/images/assets'
import { imageArray } from '../../../../common/CommonArray'
import { handleChangeImage } from '../../../../common/GlobalFunction'

const DocumentUploads = () => {
  const initialValues = {
    businessLicense: '',
    aadhaarpancard: '',
    gstcertificate: '',
    ebill: '',
    officePhoto: '',
    visitingCard: ''
  }

  const validationSchema = Yup.object().shape({
    businessLicense: Yup.string().required(BUSINESS_LICENSE_VALIDATION),
    aadhaarpancard: Yup.string().required(AADHAAR_PAN_VALIDATION),
    gstcertificate: Yup.string().required(GST_VALIDATION),
    ebill: Yup.string().required(ELECTRICITY_VALIDATION),
    officePhoto: Yup.string().required(OFFICE_IMAGE_VALIDATION),
    visitingCard: Yup.string().required(VISITING_VALIDATION)
  })

  const handleSubmit = (values) => { }

  return (
    <>
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ values, setFieldValue }) => (
          <Form>
            <div className="flex flex-wrap items-center -mx-2.5 pt-3.5 lg:pt-5 xl:pt-7 border-t border-l2">
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Business License <span className="text-[#FF3B30]">*</span></label>
                <div className="input flex items-center justify-between">
                  <div className="flex items-center space-x-2 truncate">
                    <img src={assets.PDF} alt='pdf' />
                    {values.businessLicense ? (<p className='text-12 md:text-14 2xl:text-16 text-g1 truncate'>{values.businessLicense.name}</p>
                    ) : (<p className='text-12 md:text-14 2xl:text-16 text-g7 truncate' >Upload</p>)}
                  </div>
                  <div className="relative">
                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='businessLicense' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'businessLicense')} />
                    <span className='text-12 md:text-14 2xl:text-16 underline cursor-pointer text-primary text-nowrap'>Choose File</span>
                  </div>
                </div>
                <ErrorMessage name='businessLicense' className='error text-red-500' component={"span"} />
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Aadhaar / PAN Card <span className="text-[#FF3B30]">*</span></label>
                <div className="input flex items-center justify-between">
                  <div className="flex items-center space-x-2 truncate">
                    <img src={assets.PDF} alt='pdf' />
                    {values.aadhaarpancard ? (<p className='text-12 md:text-14 2xl:text-16 text-g1 truncate'>{values.aadhaarpancard.name}</p>
                    ) : (<p className='text-12 md:text-14 2xl:text-16 text-g7 truncate' >Upload</p>)}
                  </div>
                  <div className="relative">
                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='aadhaarpancard' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'aadhaarpancard')} />
                    <span className='underline cursor-pointer text-primary text-nowrap'>Choose File</span>
                  </div>
                </div>
                <ErrorMessage name='aadhaarpancard' className='error text-red-500' component={"span"} />
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">GST Certificate <span className="text-[#FF3B30]">*</span></label>
                <div className="input flex items-center justify-between">
                  <div className="flex items-center space-x-2 truncate">
                    <img src={assets.PDF} alt='pdf' />
                    {values.gstcertificate ? (<p className='text-12 md:text-14 2xl:text-16 text-g1 truncate'>{values.gstcertificate.name}</p>
                    ) : (<p className='text-12 md:text-14 2xl:text-16 text-g7 truncate' >Upload</p>)}
                  </div>
                  <div className="relative">
                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='gstcertificate' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'gstcertificate')} />
                    <span className='underline cursor-pointer text-primary text-nowrap'>Choose File</span>
                  </div>
                </div>
                <ErrorMessage name='gstcertificate' className='error text-red-500' component={"span"} />
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Electricity Bill <span className="text-[#FF3B30]">*</span></label>
                <div className="input flex items-center justify-between">
                  <div className="flex items-center space-x-2 truncate">
                    <img src={assets.PDF} alt='pdf' />
                    {values.ebill ? (<p className='text-12 md:text-14 2xl:text-16 text-g1 truncate'>{values.ebill.name}</p>
                    ) : (<p className='text-12 md:text-14 2xl:text-16 text-g7 truncate' >Upload</p>)}
                  </div>
                  <div className="relative">
                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='ebill' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'ebill')} />
                    <span className='underline cursor-pointer text-primary text-nowrap'>Choose File</span>
                  </div>
                </div>
                <ErrorMessage name='ebill' className='error text-red-500' component={"span"} />
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Office Photo Upload <span className="text-[#FF3B30]">*</span></label>
                <div className="input flex items-center justify-between">
                  <div className="flex items-center space-x-2 truncate">
                    <img src={assets.PDF} alt='pdf' />
                    {values.officePhoto ? (<p className='text-12 md:text-14 2xl:text-16 text-g1 truncate'>{values.officePhoto.name}</p>
                    ) : (<p className='text-12 md:text-14 2xl:text-16 text-g7 truncate' >Upload</p>)}
                  </div>
                  <div className="relative">
                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='officePhoto' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'officePhoto')} />
                    <span className='underline cursor-pointer text-primary text-nowrap'>Choose File</span>
                  </div>
                </div>
                <ErrorMessage name='officePhoto' className='error text-red-500' component={"span"} />
              </div>
              <div className="w-full xs:w-1/2 p-2.5 relative">
                <label className="label">Visiting Card <span className="text-[#FF3B30]">*</span></label>
                <div className="input flex items-center justify-between">
                  <div className="flex items-center space-x-2 truncate">
                    <img src={assets.PDF} alt='pdf' />
                    {values.visitingCard ? (<p className='text-12 md:text-14 2xl:text-16 text-g1 truncate'>{values.visitingCard.name}</p>
                    ) : (<p className='text-12 md:text-14 2xl:text-16 text-g7 truncate' >Upload</p>)}
                  </div>
                  <div className="relative">
                    <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='visitingCard' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'visitingCard')} />
                    <span className='underline cursor-pointer text-primary text-nowrap'>Choose File</span>
                  </div>
                </div>
                <ErrorMessage name='visitingCard' className='error text-red-500' component={"span"} />
              </div>
            </div>
            <div className="text-center mt-6 lg:mt-8 xl:mt-10">
              <button className="btn_primary w-full max-w-[470px]">Submit</button>
            </div>
          </Form>
        )}

      </Formik>

    </>
  )
}

export default DocumentUploads