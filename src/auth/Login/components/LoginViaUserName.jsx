import { ErrorMessage, Field, Form, Formik } from 'formik'
import React, { useEffect, useState } from 'react'
import * as Yup from 'yup'
import { PASSWORD_VALIDATION, USERNAME_VALIDATION } from '../../../common/ErrorMessageCommon'
import { useNavigate } from 'react-router-dom'

const LoginViaUserName = () => {
  const navigate = useNavigate()
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const initialValues = {
    username: '',
    password: '',
  }
  const ValidationSchema = Yup.object().shape({
    username: Yup.string().required(USERNAME_VALIDATION),
    password: Yup.string().required(PASSWORD_VALIDATION),
  })
  const handleSubmit = (values) => {
    localStorage.setItem("accessToken", "Test")
    navigate("../bambam-hub")
  }
  return (
    <>
      <Formik initialValues={initialValues} validationSchema={ValidationSchema} onSubmit={handleSubmit}>
        <Form>
          <div className="space-y-2.5 lg:space-y-3 2xl:space-y-5 my-3 lg:my-5 2xl:my-7">
            <div className='relative'>
              <label className="label">User Name <span className="text-[#FE5969]">*</span></label>
              <Field type="text" name="username" className="input" placeholder="Enter User Name" />
              <ErrorMessage name="username" component="span" className="text-red-500 error -bottom-2" />
            </div>
            <div className='relative'>
              <label className="label">Password <span className="text-[#FE5969]">*</span></label>
              <div className="relative">
                <Field type={isPasswordVisible ? "text" : "password"} name="password" className="input" placeholder="Enter Password" />
                <span className="icon-eye text-[20px] text-g7 absolute top-1/2 -translate-y-1/2 right-5 cursor-pointer" onClick={() => setIsPasswordVisible(!isPasswordVisible)}></span>
              </div>
              <ErrorMessage name="password" component="span" className="text-red-500 error -bottom-2" />
            </div>
          </div>
          <div>
            <button type='submit' className="btn_primary w-full">Login</button>
          </div>
        </Form>
      </Formik>
    </>
  )
}

export default LoginViaUserName