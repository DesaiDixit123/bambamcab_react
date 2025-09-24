import { Stepper } from 'primereact/stepper';
import { StepperPanel } from 'primereact/stepperpanel';
import React, { useRef } from 'react'
import { Link } from 'react-router-dom';
import PersonalInformation from './components/PersonalInformation';
import DocumentUploads from './components/DocumentUploads';
import BankDetails from './components/BankDetails';

const IndividualRegistration = () => {
    const stepperRef = useRef(null);

    return (
        <>
            <div className="w-full max-w-[870px] bg-white rounded-xl lg:rounded-2xl 2xl:rounded-[20px] p-3.5 md:p-5 lg:p-7 my-auto">
                <h4 className="text24 text-g1 font-semibold mb-3.5 lg:mb-5 xl:mb-7">Bambam Individual Registration</h4>
                <div className="custom-stepper register">
                    <Stepper ref={stepperRef} headerPosition="bottom">
                        <StepperPanel header="Personal Information"><PersonalInformation onNext={() => stepperRef.current.nextCallback()} /></StepperPanel>
                        <StepperPanel header="Bank Details"><BankDetails onNext={() => stepperRef.current.nextCallback()} /></StepperPanel>
                        <StepperPanel header="Document Uploads"><DocumentUploads /></StepperPanel>
                    </Stepper>
                </div>
                <div className="space-x-2.5 mt-3.5 lg:mt-5 xl:mt-7 flex items-center justify-center">
                    <span className="text-14 font-semibold text-g7 block text-center">Already have an account?</span>
                    <Link to="/login" className="block text-14 font-semibold text-primary text-center">Login</Link>
                </div>
            </div>
        </>
    )
}

export default IndividualRegistration