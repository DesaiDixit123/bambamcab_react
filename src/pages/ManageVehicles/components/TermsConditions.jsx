import { ErrorMessage, Form, Formik } from 'formik'
import * as Yup from 'yup'
import { Editor } from 'primereact/editor';

const TermsConditions = () => {
  const initialValues = {
    termsConditions: ""
  }
  const handleValidationSchema = Yup.object().shape({
    termsConditions: Yup.string().required("Terms & Condition is Required")
  })
  const handleSubmit = (values) => {
    console.log('values', values)
  }
  return (
    <>
      <Formik onSubmit={handleSubmit} initialValues={initialValues} validationSchema={handleValidationSchema}>
        {({ values, setFieldValue }) => (
          <Form>
            <div className="flex flex-wrap items-start ">
              <div className="w-full p-2.5 relative">
                <label className="label">Vehicle Make <span className="text-[#FF3B30]">*</span></label>
                <Editor value={values.termsConditions} style={{ height: '155px' }} placeholder='Enter Description' className='input text-Editor' onChange={(e) => { setFieldValue("termsConditions", e.value) }} />
                <ErrorMessage name='termsConditions' component="span" className='error text-red-500' />
              </div>
            </div>
            <button className="hidden" type='submit' id='hiddenSubmitButton'>Submit</button>
          </Form>
        )}
      </Formik>

    </>
  )
}

export default TermsConditions