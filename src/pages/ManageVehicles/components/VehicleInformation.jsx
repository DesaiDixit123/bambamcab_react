import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import { Dropdown } from 'primereact/dropdown';
import { imageArray } from '../../../common/CommonArray';
import { handleChangeImage, handleDeleteImage } from '../../../common/GlobalFunction';
import { assets } from '../../../assets/images/assets';
import { BRAND_VALIDATION, FUEL_VALIDATION, VEHICLE_MAKE_VALIDATION, VEHICLE_NUMBER_VALIDATION, VEHICLE_TYPE_VALIDATION } from '../../../common/ErrorMessageCommon';
import { useNavigate } from 'react-router-dom';
import { setUrlPathId } from '../../../redux/slices/ManageVehiclesSlice';
import { useDispatch } from 'react-redux';

const VehicleInformation = () => {
  const Vehicles = [{ label: "Sedan", value: "Sedan" }, { label: "SUV", value: "SUV" }, { label: "Hatchback", value: "Hatchback" }, { label: "MUV", value: "MUV" }]
  const FuelType = [{ label: "CNG", value: "CNG" }, { label: "Petrol", value: "Petrol" }, { label: "Diesel", value: "Diesel" }, { label: "Electric", value: "Electric" }, { label: "Hybrid", value: "Hybrid" }]
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const initialValues = {
    carImage: "",
    brand: "",
    vehicleType: "",
    vehicleNumber: '',
    fuelType: '',
    vehicleMake: '',
  }
  const handleValidationSchema = Yup.object().shape({
    brand: Yup.string().required(BRAND_VALIDATION),
    vehicleType: Yup.string().required(VEHICLE_TYPE_VALIDATION),
    vehicleNumber: Yup.string().required(VEHICLE_NUMBER_VALIDATION),
    fuelType: Yup.string().required(FUEL_VALIDATION),
    vehicleMake: Yup.string().required(VEHICLE_MAKE_VALIDATION)
  })
  const handleSubmit = (values) => {
    console.log('Form submitted with values:', values)
    // dispatch(setVehicleInfo(true));
    dispatch(setUrlPathId(`100`));
    navigate(`../../manage-vehicles/add-edit/vehicle-preferences/${100}`)
  }
  return (
    <>
      <Formik onSubmit={handleSubmit} initialValues={initialValues} validationSchema={handleValidationSchema} enableReinitialize={true}>
        {({ values, setFieldValue }) => (
          <Form>
            <div className="flex flex-wrap items-start ">
              <div className="w-full">
                <div className="flex flex-wrap items-center">
                  <div className="p-2.5 relative">
                    <label className="label">Car Image</label>
                    <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] bg-l4 relative border border-dashed border-l2 rounded-lg lg:rounded-xl 2xl:rounded-2xl flex items-center justify-center">
                      <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" name='carImage' accept={imageArray.join(",")} onChange={(e) => handleChangeImage(e, setFieldValue, 'carImage')} />
                      <div className="py-2 px-4 text-center">
                        <span className="text-22 2xl:text-28 font-medium text-g7 icon-gallery"></span>
                        <span className="text-12 md:text-14 2xl:text-16 font-medium text-g7 block">Upload image here</span>
                      </div>
                    </div>
                    <ErrorMessage name='carImage' component="span" className='error text-red-500' />
                  </div>
                  {values.carImage && <div className="p-2.5">
                    <div className="w-28 xl:w-[140px] h-28 xl:h-[140px] mt-3.5">
                      <div className="relative h-full">
                        <div className="w-full h-full rounded-lg 2xl:rounded-xl overflow-hidden">
                          <img src={assets.inventory_alert} className="w-full h-full object-cover" alt="rcBookImage" />
                        </div>
                        <div className="absolute right-2 top-2 xl:right-3 xl:top-3 w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => handleDeleteImage(setFieldValue, "carImage")}>
                          <span className="icon-trash text16 text-error"></span>
                        </div>
                      </div>
                    </div>
                  </div>}
                </div>
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Brand Name<span className="text-[#FF3B30]">*</span></label>
                <Field type="text" name="brand" className="input rounded-[10px] xl:rounded-[20px]" placeholder="Enter brand name" />
                <ErrorMessage name='brand' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Vehicle Type <span className="text-[#FF3B30]">*</span></label>
                <Dropdown value={values.vehicleType} onChange={(e) => setFieldValue("vehicleType", e.target.value)} options={Vehicles} optionLabel="label" optionValue="value" placeholder="Select Vehicle" className="w-full flex input" />
                <ErrorMessage name='vehicleType' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Vehicle Number <span className="text-[#FF3B30]">*</span></label>
                <Field name="vehicleNumber" type="text" className="input rounded-[10px] xl:rounded-[20px]" placeholder="Enter Vehicle Number" />
                <ErrorMessage name='vehicleNumber' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Fuel Type <span className="text-[#FF3B30]">*</span></label>
                <Dropdown value={values.fuelType} onChange={(e) => setFieldValue("fuelType", e.target.value)} options={FuelType} optionLabel="label" optionValue="value" placeholder="Select Fuel" className="w-full flex input" />
                <ErrorMessage name='fuelType' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Vehicle Make <span className="text-[#FF3B30]">*</span></label>
                <Field name="vehicleMake" type="text" className="input rounded-[10px] xl:rounded-[20px]" placeholder="Enter vehicle make" />
                <ErrorMessage name='vehicleMake' component="span" className='error text-red-500' />
              </div>
            </div>
            <button type="submit" id="hiddenSubmitButton" style={{ display: "none" }}>Submit</button>
          </Form>
        )}
      </Formik>
    </>
  )
}

export default VehicleInformation