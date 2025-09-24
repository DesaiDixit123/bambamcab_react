import { ErrorMessage, Field, Form, Formik } from 'formik'
import React, { useRef, useState } from 'react'
import * as Yup from 'yup'
import { INVALID_MOBILE_VALIDATION, MOBILE_REGEX, MOBILE_VALIDATION, OTP_VALIDATION } from '../../../common/ErrorMessageCommon'
import PhoneInput from 'react-phone-input-2'
import { useTimer } from 'react-timer-hook'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const OTP_LENGTH = 6;

const LoginViaOtp = () => {
  const [showOtp, setShowOtp] = useState(false);
  const initialValues = {
    mobile: '',
    otp: Array(OTP_LENGTH).fill("")
  }
  const navigate = useNavigate();

  const [disableSendButton, setDisableSendButton] = useState(false);

  const otpRefs = useRef([...Array(OTP_LENGTH)].map(() => React.createRef()));

  const expiryTimestamp = new Date();
  expiryTimestamp.setSeconds(expiryTimestamp.getSeconds() + 60); // 60 seconds
  const { seconds, minutes, restart } = useTimer({
    expiryTimestamp,
    onExpire: () => {
      setDisableSendButton(true);
      // startNewTimer();
    },
  });
  // Timer setup with react-timer-hook
  const startNewTimer = () => {
    const newExpiryTimestamp = new Date();
    newExpiryTimestamp.setSeconds(newExpiryTimestamp.getSeconds() + 60);
    restart(newExpiryTimestamp);
    setDisableSendButton(false);
  };

  const handleSendAgain = async () => {
    try {
      if (disableSendButton) {
        restart();
        // const response =
        //     pageOtp === "newAdminLogIn"
        //         ? await dispatch(newAdminLogIn({ email: verifyEmail })).unwrap()
        //         : await dispatch(forgetPassword({ email: verifyEmail })).unwrap();
        // if (response?.IsSuccess) {
        //     toast.success(response?.Message);
        startNewTimer();
        // setDisableSendButton(false);
        // }
      }
    } catch (error) {
      console.log("error :>> ", error);
    }
  };

  const handleKeyDown = (e, index) => {
    if (
      e.key === "Backspace" &&
      index > 0 &&
      !e.target.value
    ) {
      otpRefs.current[index - 1].current.focus();
    }
  };

  const handleChange = (e, index, setFieldValue) => {
    const value = e.target.value;
    if (/^[0-9]?$/.test(value)) {
      setFieldValue(`otp[${index}]`, value);
      if (value && index < OTP_LENGTH - 1) {
        otpRefs.current[index + 1].current.focus();
      }
    }
  };

  const handleValidationSchema = Yup.object().shape({
    mobile: Yup.string().required(MOBILE_VALIDATION).matches(MOBILE_REGEX, INVALID_MOBILE_VALIDATION),
    otp: showOtp
      ? Yup.array().required(OTP_VALIDATION).test("all-digits", OTP_VALIDATION, (value) => { return Array.isArray(value) && value.every((v) => /^[0-9]$/.test(v)); })
      : Yup.array().notRequired(),
  })


  const handleSubmit = async (values, { validateForm, setFieldTouched }) => {
    if (!showOtp) {
      setFieldTouched("mobile", true);
      const errors = await validateForm();
      if (!errors.mobile) {
        toast.success("OTP sent!");
        setShowOtp(true);
        startNewTimer();
      }
    } else {
      const otpValue = values.otp.join("");
      const payload = { mobile: values.mobile, otp: otpValue };

      navigate("/bambam-hub");
      toast.success("Login Successful!");
    }
  };

  return (
    <>
      <Formik initialValues={initialValues} validationSchema={handleValidationSchema} onSubmit={handleSubmit}>
        {({ setFieldValue, values }) => (
          <Form>
            <div className="space-y-2.5 lg:space-y-3 2xl:space-y-5 my-3 lg:my-5 2xl:my-7">
              <div className='relative'>
                <label className="label">Mobile Number  <span className="text-[#FE5969]">*</span></label>
                <div className="input phone-input">
                  <PhoneInput onlyCountries={['in']} country='in' placeholder='12345-67890' disableCountryCode disableDropdown name="mobile" onChange={(value) => (setFieldValue("mobile", value))} />
                </div>
                <ErrorMessage name="mobile" component="span" className="text-red-500 error -bottom-2" />
              </div>


              {showOtp && <>
                <div className='relative'>
                  <label className="label">Enter OTP <span className="text-[#FE5969]">*</span></label>
                  <div className="flex items-center space-x-4">
                    {

                      values.otp.map((_, index) => (
                        <Field name={`otp[${index}]`} key={index}>
                          {({ field }) => (
                            <input
                              {...field}
                              type="text"
                              maxLength="1"
                              className="input text-center"
                              placeholder="0"
                              ref={otpRefs.current[index]}
                              onKeyDown={(e) => handleKeyDown(e, index)}
                              onChange={(e) => handleChange(e, index, setFieldValue)}
                            />
                          )}
                        </Field>
                      ))}
                  </div>
                  {/* Global error */}
                  <ErrorMessage name="otp" component="span" className="text-red-500 error -bottom-4" />
                </div>
                <div className="flex items-center justify-between mt-2.5 xl:mt-4">
                  <span className="text-12 font-semibold text-primary">{minutes}:{seconds.toString().padStart(2, "0")}</span>
                  <span className={`text-12 font-semibold ${disableSendButton ? "text-primary cursor-pointer" : "text-gray-600 cursor-not-allowed"}`} onClick={() => { handleSendAgain() }}>Send Again</span>
                </div>
              </>}


            </div>
            <div>
              <button type='submit' className="btn_primary w-full" >{showOtp ? "Verify OTP" : "Login"}</button>
            </div>
          </Form>
        )}

      </Formik >
    </>
  )
}

export default LoginViaOtp