import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../../assets/images/assets'

const Register = () => {
    const navigate = useNavigate()
    const [selectedOption, setSelectedOption] = useState("personal")

    const handleSubmit = () => {
        if (selectedOption === "personal") {
            navigate("../individual-registration")
        } else {
            navigate("../company-registration")
        }
    }
    return (
        <>
            <div className="w-full max-w-[360px] xs:max-w-[680px] bg-white rounded-xl lg:rounded-2xl 2xl:rounded-[20px] p-3.5 md:p-5 lg:p-7 my-auto">
                <h4 className="text24 text-g1 font-semibold mb-3.5 lg:mb-5 xl:mb-7 text-center">Become a BamBam Partner</h4>
                <div className="flex flex-wrap xs:flex-nowrap items-start -mx-2">
                    <div className='p-2 relative'>
                        <img src={assets.personal_car} alt="" />
                        <div className="flex items-center space-x-2 mt-3">
                            <div className="w-max relative">
                                <input type="radio" name="registerType" defaultChecked value="personal" id="radio" className="absolute inset-0 w-full h-full opacity-0 z-10" onChange={(e) => setSelectedOption(e.target.value)}
                                />
                                <div className="radio anim">
                                    <span className="anim"></span>
                                </div>
                            </div>
                            <span className='text-16 text-g1 font-semibold'>Do you have car?</span>
                        </div>
                    </div>
                    <div className='p-2 relative'>
                        <img src={assets.company_car} alt="" />
                        <div className="flex items-center space-x-2 mt-3">
                            <div className="w-max relative">
                                <input type="radio" name="registerType" id="radio" value="company" onChange={(e) => setSelectedOption(e.target.value)} className="absolute inset-0 w-full h-full opacity-0 z-10" />
                                <div className="radio anim">
                                    <span className="anim"></span>
                                </div>
                            </div>
                            <span className='text-16 text-g1 font-semibold'>Have a fleet of cars and drivers?</span>
                        </div>
                    </div>
                </div>
                <div className="mt-5">
                    <button className='btn_primary' onClick={handleSubmit}>Next</button>
                </div>
            </div>
        </>
    )
}

export default Register