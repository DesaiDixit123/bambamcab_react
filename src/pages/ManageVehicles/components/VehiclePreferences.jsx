import { ErrorMessage, Field, Form, Formik } from 'formik'
import React from 'react'
import { LUGGAGE_CARRIER_VALIDATION, PET_FRIENDLY_VALIDATION, SEAT_BELTS_VALIDATION, SOURCING_VALIDATION } from '../../../common/ErrorMessageCommon'
import * as Yup from 'yup'
import { LuggageCarrier, PetFriendly, SeatBelt, Sourcing } from '../../../common/CommonArray'
import { Dropdown } from 'primereact/dropdown'
import { useNavigate, useParams } from 'react-router-dom'

const VehiclePreferences = () => {
  const navigate = useNavigate()
  const {id} = useParams()
  const initialValues = {
    sourcing: "",
    petFriendly: '',
    luggageCarrier: '',
    workingRearSeatBelts: '',
  }
  const handleValidationSchema = Yup.object().shape({
    sourcing: Yup.string().required(SOURCING_VALIDATION),
    petFriendly: Yup.string().required(PET_FRIENDLY_VALIDATION),
    luggageCarrier: Yup.string().required(LUGGAGE_CARRIER_VALIDATION),
    workingRearSeatBelts: Yup.string().required(SEAT_BELTS_VALIDATION),
  })
  const handleSubmit = (values) => {
    console.log('Form submitted with values:', values)
    navigate(`../../manage-vehicles/add-edit/vehicle-document/${id}`)
  }
  return (
    <>
      <Formik onSubmit={handleSubmit} initialValues={initialValues} validationSchema={handleValidationSchema}>
        {({ values, setFieldValue }) => (
          <Form>
            <div className="flex flex-wrap items-start">
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Sourcing <span className="text-[#FF3B30]">*</span></label>
                <Dropdown value={values.sourcing} onChange={(e) => setFieldValue("sourcing", e.target.value)} options={Sourcing} optionLabel="label" optionValue="value" placeholder="Select" className="w-full flex input" />
                <ErrorMessage name='sourcing' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Pet Friendly <span className="text-[#FF3B30]">*</span></label>
                <Dropdown value={values.petFriendly} onChange={(e) => setFieldValue("petFriendly", e.target.value)} options={PetFriendly} optionLabel="label" optionValue="value" placeholder="Select" className="w-full flex input" />
                <ErrorMessage name='petFriendly' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Luggage Carrier <span className="text-[#FF3B30]">*</span></label>
                <Dropdown value={values.luggageCarrier} onChange={(e) => setFieldValue("luggageCarrier", e.target.value)} options={LuggageCarrier} optionLabel="label" optionValue="value" placeholder="Select" className="w-full flex input" />
                <ErrorMessage name='luggageCarrier' component="span" className='error text-red-500' />
              </div>
              <div className="w-full xs:w-1/2 md:w-1/3 p-2.5 relative">
                <label className="label">Working Rear Seat Belts <span className="text-[#FF3B30]">*</span></label>
                <Dropdown value={values.workingRearSeatBelts} onChange={(e) => setFieldValue("workingRearSeatBelts", e.target.value)} options={SeatBelt} optionLabel="label" optionValue="value" placeholder="Select" className="w-full flex input" />
                <ErrorMessage name='workingRearSeatBelts' component="span" className='error text-red-500' />
              </div>
            </div>
            <button type="submit" id="hiddenSubmitButton" style={{ display: "none" }}>Submit</button>
          </Form>
        )}
      </Formik>
    </>
  )
}

export default VehiclePreferences