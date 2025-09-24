import { ErrorMessage, Form, Formik } from 'formik'
import { Calendar } from 'primereact/calendar'
import * as Yup from 'yup'
import { imageArray, PermitType } from '../../../common/CommonArray'
import { Dropdown } from 'primereact/dropdown'
import { assets } from '../../../assets/images/assets'
import { handleChangeImage, handleDeleteImage } from '../../../common/GlobalFunction'
import { FITNESS_EXPIRY, FITNESS_IMAGE, INSURANCE_EXPIRY, INSURANCE_IMAGE, PERMIT_EXPIRY, PERMIT_IMAGE, PERMIT_TYPE, PUC_IMAGE, RC_IMAGE_VALIDATION } from '../../../common/ErrorMessageCommon'
import { useNavigate, useParams } from 'react-router-dom'

const VehicleDocuments = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  const initialValues = {
    insuranceExpiry: '',
    fitnessExpiry: '',
    permitExpiry: '',
    permitType: '',
    insuranceImage: '',
    fitnessImage: '',
    permitImage: '',
    pucImage: '',
    rcImage: '',
  }
  const handleValidationSchema = Yup.object().shape({
    insuranceExpiry: Yup.string().required(INSURANCE_EXPIRY),
    fitnessExpiry: Yup.string().required(FITNESS_EXPIRY),
    insuranceImage: Yup.string().required(INSURANCE_IMAGE),
    fitnessImage: Yup.string().required(FITNESS_IMAGE),
    permitExpiry: Yup.string().required(PERMIT_EXPIRY),
    permitType: Yup.string().required(PERMIT_TYPE),
    permitImage: Yup.string().required(PERMIT_IMAGE),
    pucImage: Yup.string().required(PUC_IMAGE),
    rcImage: Yup.string().required(RC_IMAGE_VALIDATION),
  })
  const handleSubmit = (values) => {
    console.log('Form submitted with values:', values)
    navigate(`../../manage-vehicles/add-edit/include-facilities/${id}`)
  }
  return (
    <>
      <Formik onSubmit={handleSubmit} initialValues={initialValues} validationSchema={handleValidationSchema}>
        {({ values, setFieldValue }) => (
          <Form>
            <div className="flex flex-wrap items-start ">
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Insurance Expiry <span className="text-[#FF3B30]">*</span></label>
                <Calendar value={values.insuranceExpiry} onChange={(e) => setFieldValue("insuranceExpiry", e.target.value)} showIcon placeholder="Select" className="w-full flex input" />
                <ErrorMessage name='insuranceExpiry' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Fitness Expiry <span className="text-[#FF3B30]">*</span></label>
                <Calendar value={values.fitnessExpiry} onChange={(e) => setFieldValue("fitnessExpiry", e.target.value)} showIcon placeholder="Select" className="w-full flex input" />
                <ErrorMessage name='fitnessExpiry' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Permit Expiry <span className="text-[#FF3B30]">*</span></label>
                <Calendar value={values.permitExpiry} onChange={(e) => setFieldValue("permitExpiry", e.target.value)} showIcon placeholder="Select" className="w-full flex input" />
                <ErrorMessage name='permitExpiry' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Permit Type <span className="text-[#FF3B30]">*</span></label>
                <Dropdown value={values.permitType} onChange={(e) => setFieldValue("permitType", e.target.value)} options={PermitType} optionLabel="label" optionValue="value" placeholder="Select" className="w-full flex input" />
                <ErrorMessage name='permitType' component="span" className='error text-red-500' />
              </div>
              <div className='flex items-center flex-wrap w-full'>
                <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                  <div className="flex flex-wrap items-center -mx-1 xl:-mx-2">
                    <div className="p-1 xl:p-2 relative">
                      <label className="label">Insurance Document <span className="text-[#FF3B30]">*</span></label>
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] bg-l4 relative border border-dashed border-l2 rounded-lg lg:rounded-xl 2xl:rounded-2xl flex items-center justify-center">
                        <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='insuranceImage' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'insuranceImage')} />
                        <div className="py-2 px-4 text-center">
                          <span className="text-22 2xl:text-28 font-medium text-g7 icon-gallery"></span>
                          <span className="text-12 md:text-14 2xl:text-16 font-medium text-g7 block">Upload image here</span>
                        </div>
                      </div>
                      <ErrorMessage name='insuranceImage' component="span" className='error text-red-500 text-nowrap' />
                    </div>
                    {values.insuranceImage && <div className="p-1 xl:p-2">
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] mt-3.5">
                        <div className="relative h-full">
                          <div className="w-full h-full rounded-lg 2xl:rounded-xl overflow-hidden">
                            <img src={assets.inventory_alert} className="w-full h-full object-cover" alt="rcBookImage" />
                          </div>
                          <div className="absolute right-2 top-2 xl:right-3 xl:top-3 w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => handleDeleteImage(setFieldValue, "insuranceImage")}>
                            <span className="icon-trash text16 text-error"></span>
                          </div>
                        </div>
                      </div>
                    </div>}
                  </div>
                </div>
                <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                  <div className="flex flex-wrap items-center -mx-1 xl:-mx-2">
                    <div className="p-1 xl:p-2 relative">
                      <label className="label">Fitness Document <span className="text-[#FF3B30]">*</span></label>
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] bg-l4 relative border border-dashed border-l2 rounded-lg lg:rounded-xl 2xl:rounded-2xl flex items-center justify-center">
                        <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='fitnessImage' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'fitnessImage')} />
                        <div className="py-2 px-4 text-center">
                          <span className="text-22 2xl:text-28 font-medium text-g7 icon-gallery"></span>
                          <span className="text-12 md:text-14 2xl:text-16 font-medium text-g7 block">Upload image here</span>
                        </div>
                      </div>
                      <ErrorMessage name='fitnessImage' component="span" className='error text-red-500 text-nowrap' />
                    </div>
                    {values.fitnessImage && <div className="p-1 xl:p-2">
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] mt-3.5">
                        <div className="relative h-full">
                          <div className="w-full h-full rounded-lg 2xl:rounded-xl overflow-hidden">
                            <img src={assets.inventory_alert} className="w-full h-full object-cover" alt="rcBookImage" />
                          </div>
                          <div className="absolute right-2 top-2 xl:right-3 xl:top-3 w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => handleDeleteImage(setFieldValue, "fitnessImage")}>
                            <span className="icon-trash text16 text-error"></span>
                          </div>
                        </div>
                      </div>
                    </div>}
                  </div>
                </div>
                <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                  <div className="flex flex-wrap items-center -mx-1 xl:-mx-2">
                    <div className="p-1 xl:p-2 relative">
                      <label className="label">Permit Document <span className="text-[#FF3B30]">*</span></label>
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] bg-l4 relative border border-dashed border-l2 rounded-lg lg:rounded-xl 2xl:rounded-2xl flex items-center justify-center">
                        <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='permitImage' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'permitImage')} />
                        <div className="py-2 px-4 text-center">
                          <span className="text-22 2xl:text-28 font-medium text-g7 icon-gallery"></span>
                          <span className="text-12 md:text-14 2xl:text-16 font-medium text-g7 block">Upload image here</span>
                        </div>
                      </div>
                      <ErrorMessage name='permitImage' component="span" className='error text-red-500 text-nowrap' />
                    </div>
                    {values.permitImage && <div className="p-1 xl:p-2">
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] mt-3.5">
                        <div className="relative h-full">
                          <div className="w-full h-full rounded-lg 2xl:rounded-xl overflow-hidden">
                            <img src={assets.inventory_alert} className="w-full h-full object-cover" alt="rcBookImage" />
                          </div>
                          <div className="absolute right-2 top-2 xl:right-3 xl:top-3 w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => handleDeleteImage(setFieldValue, "permitImage")}>
                            <span className="icon-trash text16 text-error"></span>
                          </div>
                        </div>
                      </div>
                    </div>}
                  </div>
                </div>
                <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                  <div className="flex flex-wrap items-center -mx-1 xl:-mx-2">
                    <div className="p-1 xl:p-2 relative">
                      <label className="label">PUC <span className="text-[#FF3B30]">*</span></label>
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] bg-l4 relative border border-dashed border-l2 rounded-lg lg:rounded-xl 2xl:rounded-2xl flex items-center justify-center">
                        <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='pucImage' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'pucImage')} />
                        <div className="py-2 px-4 text-center">
                          <span className="text-22 2xl:text-28 font-medium text-g7 icon-gallery"></span>
                          <span className="text-12 md:text-14 2xl:text-16 font-medium text-g7 block">Upload image here</span>
                        </div>
                      </div>
                      <ErrorMessage name='pucImage' component="span" className='error text-red-500 text-nowrap' />
                    </div>
                    {values.pucImage && <div className="p-1 xl:p-2">
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] mt-3.5">
                        <div className="relative h-full">
                          <div className="w-full h-full rounded-lg 2xl:rounded-xl overflow-hidden">
                            <img src={assets.inventory_alert} className="w-full h-full object-cover" alt="rcBookImage" />
                          </div>
                          <div className="absolute right-2 top-2 xl:right-3 xl:top-3 w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => handleDeleteImage(setFieldValue, "pucImage")}>
                            <span className="icon-trash text16 text-error"></span>
                          </div>
                        </div>
                      </div>
                    </div>}
                  </div>
                </div>
                <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                  <div className="flex flex-wrap items-center -mx-1 xl:-mx-2">
                    <div className="p-1 xl:p-2 relative">
                      <label className="label">Rc Image <span className="text-[#FF3B30]">*</span></label>
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] bg-l4 relative border border-dashed border-l2 rounded-lg lg:rounded-xl 2xl:rounded-2xl flex items-center justify-center">
                        <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='rcImage' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'rcImage')} />
                        <div className="py-2 px-4 text-center">
                          <span className="text-22 2xl:text-28 font-medium text-g7 icon-gallery"></span>
                          <span className="text-12 md:text-14 2xl:text-16 font-medium text-g7 block">Upload image here</span>
                        </div>
                      </div>
                      <ErrorMessage name='rcImage' component="span" className='error text-red-500 text-nowrap' />
                    </div>
                    {values.rcImage && <div className="p-1 xl:p-2">
                      <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] mt-3.5">
                        <div className="relative h-full">
                          <div className="w-full h-full rounded-lg 2xl:rounded-xl overflow-hidden">
                            <img src={assets.inventory_alert} className="w-full h-full object-cover" alt="rcBookImage" />
                          </div>
                          <div className="absolute right-2 top-2 xl:right-3 xl:top-3 w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => handleDeleteImage(setFieldValue, "rcImage")}>
                            <span className="icon-trash text16 text-error"></span>
                          </div>
                        </div>
                      </div>
                    </div>}
                  </div>
                </div>
              </div>
            </div>
            <button className="hidden" type='submit' id='hiddenSubmitButton'>Submit</button>
          </Form>
        )}
      </Formik>
    </>
  )
}

export default VehicleDocuments