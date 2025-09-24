import React from 'react'
import Header from '../../components/Header'
import { Link, Navigate, NavLink, Route, Routes } from 'react-router-dom'
import VehicleInformationDetails from './components/VehicleInformationDetails'
import VehicleDocumentsDetails from './components/VehicleDocumentsDetails'
import VehiclePreferencesDetails from './components/VehiclePreferencesDetails'
import TripHistoryDetails from './components/TripHistoryDetails'
import { usePathId } from '../../redux/slices/ManageVehiclesSlice'

const VehicleDetails = () => {
    const pathId = usePathId()
    return (
        <>
            <Header name={"Manage Vehicles"} />
            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="flex items-center justify-between">
                    <Link to={"../manage-vehicles"} className="btn_primary flex items-center w-auto space-x-2">
                        <span className="icon-left text-[20px] xl:text-[24px]"></span>
                        <span>Back</span>
                    </Link>
                </div>
                <div className="bg-white border border-l2 rounded-xl p-3">
                    <ul className="flex items-center space-x-2.5 xl:space-x-4 overflow-x-auto">
                        <li>
                            <NavLink to={`../manage-vehicles/details/vehicle-info/${pathId}`} className={({ isActive }) => `inline-block whitespace-nowrap py-1.5 xl:py-2.5 px-2 xl:px-3.5 rounded-xl text-12 lg:text-14 xl:text-16 font-semibold ${isActive ? "bg-primary text-white" : "text-g1"}`}>Vehicle Information</NavLink>
                        </li>
                        <li>
                            <NavLink to={`../manage-vehicles/details/vehicle-documents/${pathId}`} className={({ isActive }) => `inline-block whitespace-nowrap py-1.5 xl:py-2.5 px-2 xl:px-3.5 rounded-xl text-12 lg:text-14 xl:text-16 font-semibold ${isActive ? "bg-primary text-white" : "text-g1"}`}>Vehicle Documents</NavLink>
                        </li>
                        <li>
                            <NavLink to={`../manage-vehicles/details/vehicle-preferences/${pathId}`} className={({ isActive }) => `inline-block whitespace-nowrap py-1.5 xl:py-2.5 px-2 xl:px-3.5 rounded-xl text-12 lg:text-14 xl:text-16 font-semibold ${isActive ? "bg-primary text-white" : "text-g1"}`}>Vehicle Preferences</NavLink>
                        </li>
                        <li>
                            <NavLink to={`../manage-vehicles/details/trip-history/${pathId}`} className={({ isActive }) => `inline-block whitespace-nowrap py-1.5 xl:py-2.5 px-2 xl:px-3.5 rounded-xl text-12 lg:text-14 xl:text-16 font-semibold ${isActive ? "bg-primary text-white" : "text-g1"}`}>Trip History</NavLink>
                        </li>
                    </ul>
                </div>
                <div>
                    <Routes>
                        <Route index element={<Navigate to={`vehicle-info/${pathId}`} />} />
                        <Route path='vehicle-info/:id' element={<VehicleInformationDetails />} />
                        <Route path='vehicle-documents/:id' element={<VehicleDocumentsDetails />} />
                        <Route path='vehicle-preferences/:id' element={<VehiclePreferencesDetails />} />
                        <Route path='trip-history/:id' element={<TripHistoryDetails />} />
                    </Routes>
                </div>
            </div>
        </>
    )
}

export default VehicleDetails