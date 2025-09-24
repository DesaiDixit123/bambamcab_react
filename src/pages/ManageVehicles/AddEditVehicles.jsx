import React from 'react'
import Header from '../../components/Header'
import { Link, Navigate, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import VehicleInformation from './components/VehicleInformation'
import VehicleDocuments from './components/VehicleDocuments'
import VehiclePreferences from './components/VehiclePreferences'
import IncludeFacilities from './components/IncludeFacilities'
import ExcludeFacilities from './components/ExcludeFacilities'
import VehicleFeatures from './components/VehicleFeatures'
import TermsConditions from './components/TermsConditions'
import { usePathId } from '../../redux/slices/ManageVehiclesSlice'
// Removed unused imports

const AddEditVehicles = () => {
    const path = "../manage-vehicles/add-edit"
    const urlPath = useLocation().pathname;
    const pathId = usePathId()

    const handleNextClick = () => {
        if (urlPath.includes('vehicle-info')) {
            const submitButton = document.getElementById("hiddenSubmitButton");
            if (submitButton) { submitButton.click(); }
        } else if (urlPath.includes('vehicle-preferences')) {
            const submitButton = document.getElementById("hiddenSubmitButton");
            if (submitButton) { submitButton.click(); }
        } else if (urlPath.includes('vehicle-document')) {
            const submitButton = document.getElementById("hiddenSubmitButton");
            if (submitButton) { submitButton.click(); }
        } else if (urlPath.includes('include-facilities')) {
            const submitButton = document.getElementById("hiddenSubmitButton");
            if (submitButton) { submitButton.click(); }
        } else if (urlPath.includes('exclude-facilities')) {
            const submitButton = document.getElementById("hiddenSubmitButton");
            if (submitButton) { submitButton.click(); }
        } else if (urlPath.includes('vehicle-features')) {
            const submitButton = document.getElementById("hiddenSubmitButton");
            if (submitButton) { submitButton.click(); }
        } else if (urlPath.includes('term-condition')) {
            const submitButton = document.getElementById("hiddenSubmitButton");
            if (submitButton) { submitButton.click(); }
        }
    }
    return (
        <>
            <Header name={"Manage Vehicles"} />
            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="flex items-center justify-between">
                    <h6 className='text20 font-semibold text-g1'>Vehicle</h6>
                    <div className='flex space-x-2'>
                        <Link className='btn_primary w-auto flex items-center space-x-1' to={-1}>
                            <span className='icon-left text-[18px] lg:text-[20px] xl:text-[24px]'></span>
                            <span>Back</span>
                        </Link>
                        <button type='submit' className='btn_primary w-auto' onClick={handleNextClick}> {urlPath.includes('term-condition') ? "Save" : "Save & Continue"} </button>
                    </div>
                </div>

                <div className="w-full mx-auto py-4 lg:py-6 xl:py-8 overflow-x-auto">
                    <div className="flex items-start justify-between mt-2 w-full min-w-[768px]">
                        <div className="w-[14.28%] relative stepper">
                            <NavLink to={`${path}/vehicle-info${pathId ? `/${pathId}` : ''}`}>
                                <span></span>
                                <div className="border border-primary p-[2px] w-5 h-5 rounded-full absolute left-1/2 -translate-x-1/2 bottom-full">
                                    <div className="w-full h-full bg-primary rounded-full "></div>
                                </div>
                                <h5 className="text-14 lg:text-16 font-semibold text-g1 text-center max-w-[140px] mx-auto">Vehicle Information</h5>
                            </NavLink>
                        </div>
                        <div className="w-[14.28%] relative stepper">
                            <NavLink to={`${path}/vehicle-preferences/${pathId}`}>
                                <span></span>
                                <div className="p-[2px] w-5 h-5 rounded-full absolute left-1/2 -translate-x-1/2 bottom-full">
                                    <div className="w-full h-full bg-l2 rounded-full "></div>
                                </div>
                                <h5 className="text-14 lg:text-16 font-normal text-g7 text-center max-w-[140px] mx-auto text-wrap">Vehicle Preferences</h5>
                            </NavLink>
                        </div>
                        <div className="w-[14.28%] relative stepper">
                            <NavLink to={`${path}/vehicle-document/${pathId}`}>
                                <span></span>
                                <div className="p-[2px] w-5 h-5 rounded-full absolute left-1/2 -translate-x-1/2 bottom-full">
                                    <div className="w-full h-full bg-l2 rounded-full "></div>
                                </div>
                                <h5 className="text-14 lg:text-16 font-normal text-g7 text-center max-w-[140px] mx-auto text-wrap">Vehicle Documents</h5>
                            </NavLink>
                        </div>
                        <div className="w-[14.28%] relative stepper">
                            <NavLink to={`${path}/include-facilities/${pathId}`}>
                                <span></span>
                                <div className="p-[2px] w-5 h-5 rounded-full absolute left-1/2 -translate-x-1/2 bottom-full">
                                    <div className="w-full h-full bg-l2 rounded-full "></div>
                                </div>
                                <h5 className="text-14 lg:text-16 font-normal text-g7 text-center max-w-[130px] mx-auto text-wrap">Include Facilities</h5>
                            </NavLink>
                        </div>
                        <div className="w-[14.28%] relative stepper">
                            <NavLink to={`${path}/exclude-facilities/${pathId}`}>
                                <span></span>
                                <div className=" p-[2px] w-5 h-5 rounded-full absolute left-1/2 -translate-x-1/2 bottom-full">
                                    <div className="w-full h-full bg-l2 rounded-full "></div>
                                </div>
                                <h5 className="text-14 lg:text-16 font-normal text-g7 text-center max-w-[130px] mx-auto text-wrap">Exclude Facilities</h5>
                            </NavLink>
                        </div>
                        <div className="w-[14.28%] relative stepper">
                            <NavLink to={`${path}/vehicle-features/${pathId}`}>
                                <span></span>
                                <div className=" p-[2px] w-5 h-5 rounded-full absolute left-1/2 -translate-x-1/2 bottom-full">
                                    <div className="w-full h-full bg-l2 rounded-full "></div>
                                </div>
                                <h5 className="text-14 lg:text-16 font-normal text-g7 text-center max-w-[130px] mx-auto text-wrap">Vehicle Features</h5>
                            </NavLink>
                        </div>
                        <div className="w-[14.28%] relative">
                            <NavLink to={`${path}/term-condition/${pathId}`}>
                                <div className=" p-[2px] w-5 h-5 rounded-full absolute left-1/2 -translate-x-1/2 bottom-full">
                                    <div className="w-full h-full bg-l2 rounded-full "></div>
                                </div>
                                <h5 className="text-14 lg:text-16 font-normal text-g7 text-center max-w-[140px] mx-auto text-wrap">Terms & Conditions</h5>
                            </NavLink>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <Routes>
                        <Route index element={<Navigate to="vehicle-info" />} />
                        <Route path="vehicle-info" element={<VehicleInformation />} />
                        <Route path="vehicle-info/:id" element={<VehicleInformation />} />
                        <Route path="vehicle-preferences/:id" element={<VehiclePreferences />} />
                        <Route path="vehicle-document/:id" element={<VehicleDocuments />} />
                        <Route path="include-facilities/:id" element={<IncludeFacilities />} />
                        <Route path="exclude-facilities/:id" element={<ExcludeFacilities />} />
                        <Route path="vehicle-features/:id" element={<VehicleFeatures />} />
                        <Route path="term-condition/:id" element={<TermsConditions />} />
                    </Routes>
                </div>
            </div>
        </>
    )
}

export default AddEditVehicles