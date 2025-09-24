import React from 'react'
import { imageArray } from '../../../common/CommonArray'
import toast from 'react-hot-toast'
import { DESCRIPTION_VALIDATION, LOGO_VALIDATION } from '../../../common/ErrorMessageCommon'
import * as Yup from 'yup'
import { ErrorMessage, Field, FieldArray, Form, Formik } from 'formik'
import { useNavigate, useParams } from 'react-router-dom'

const IncludeFacilities = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const initialValue = {
    included_facilities: [
      {
        logo: "",
        description: ""
      }
    ],
  }
  const validationSchema = Yup.object().shape({
    included_facilities: Yup.array().of(
      Yup.object().shape({
        logo: Yup.string().required(LOGO_VALIDATION),
        description: Yup.string().required(DESCRIPTION_VALIDATION),
      })
    ),
  })

  const handleAddIncludeFacilities = async (values, push, validateForm) => {
    // Check if all existing items are valid (logo and description filled)
    const allFilled = values.included_facilities.every(item => item.logo && item.description);

    if (allFilled) {
      push({ logo: "", description: "" });
      await validateForm(); // re-validate form after adding new item
    } else {
      toast.error("All fields are required");
    }
  };


  // File Add Form Array
  const handleFileChangeFormArray = async (event, index, setFieldValue, key) => {
    if (event?.target?.files?.length > 0) {
      const files = event?.target?.files;
      const file = files[0];
      if (imageArray.includes(file?.type)) {
        // const formData = new FormData();
        // formData.append("file", file);
        // const response = await dispatch(carTypeFileUpload(formData)).unwrap();
        setFieldValue(`${key}[${index}].logo`, file);
      }
      else {
        toast.error("File type is not allowed.");
        return;
      }
    }
  };

  // File Remove Form Array
  const handleDeleteLogoFormArray = (index, setFieldValue, key) => {
    setFieldValue(`${key}[${index}].logo`, null);
  };

  const handleSubmit = (values) => {
    console.log(values)
    navigate(`../../manage-vehicles/add-edit/exclude-facilities/${id}`)
  }
  return (
    <>
      <Formik initialValues={initialValue} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ setFieldValue, values, validateField }) => (<Form>
          <FieldArray name='included_facilities'>
            {({ push, remove }) => (
              <>
                <div className="flex justify-between">
                  <div className='ml-auto px-1 sm:px-2.5'>
                    <span className='w-9 h-9 xl:w-10 xl:h-10  bg-primary flex items-center justify-center rounded-full' onClick={() => handleAddIncludeFacilities(values, push, validateField)}>
                      <span className="icon-add text-[22px] text-white"></span>
                    </span>
                  </div>
                </div>
                {values?.included_facilities?.map((facilities, index) => (
                  <div className="flex flex-wrap items-start " key={index}>
                    <div className="w-full sm:w-2/12 p-1 sm:p-2.5 relative">
                      <label className="label">Logo <span className="text-[#FF3B30]">*</span></label>
                      <div className="input w-full sm:h-[calc(100%-20px)] relative border-dashed flex items-center justify-center overflow-hidden">
                        {facilities?.logo ? (<>
                          <img src={facilities.logo} alt="" className="w-full h-full object-cover overflow-hidden max-w-8" />
                          <div className="absolute top-1/2 -translate-y-1/2 right-3 w-6 h-6 rounded-lg bg-white border border-l2 flex items-center justify-center" onClick={() => handleDeleteLogoFormArray(index, setFieldValue, 'included_facilities')}>
                            <span className="icon-trash text-[14px] text-[#FF3B30]"></span>
                          </div>
                        </>
                        ) : <>
                          <input type="file" className="absolute opacity-0 z-10 w-full h-full inset-0" accept={imageArray.join(",")} onChange={(event) => handleFileChangeFormArray(event, index, setFieldValue, 'included_facilities')} />
                          <div className="2xl:py-[3px] px-4 text-center flex items-center space-x-2">
                            <span className="text-[18px] 2xl:text-[20px] font-medium text-g7 icon-add"></span>
                            <span className="text-12 md:text-14 font-normal text-g7 block">Upload</span>
                          </div>
                        </>}
                      </div>
                      <ErrorMessage name={`included_facilities.${index}.logo`} component={'span'} className='error text-red-500' />
                    </div>
                    <div className="w-full sm:w-10/12 flex">
                      <div className={`w-full ${index > 0 && 'xs:w-[calc(100%-60px)] xl:w-[calc(100%-68px)] 2xl:w-[calc(100%-76px)]'} p-1 sm:p-2.5 relative`}>
                        <label className="label">Description <span className="text-[#FF3B30]">*</span></label>
                        <Field type="text" className="input" placeholder="Enter Facility Description" name={`included_facilities.${index}.description`} />
                        <ErrorMessage name={`included_facilities.${index}.description`} component={'span'} className='error text-red-500' />
                      </div>
                      {index > 0 &&
                        <div className="w-9 h-9 xl:w-10 xl:h-10 2xl:w-11 2xl:h-11 border border-l2 flex items-center justify-center rounded-[20px] mt-5  sm:ml-auto ml-2" onClick={() => remove(index)}>
                          <span className="icon-trash text-18 sm:text-[20px] text-[#FF3B30]"></span>
                        </div>
                      }
                    </div>
                  </div>
                ))}
              </>)}
          </FieldArray>
          <button className="hidden" type='submit' id='hiddenSubmitButton'>Submit</button>
        </Form>)}
      </Formik>
    </>
  )
}

export default IncludeFacilities