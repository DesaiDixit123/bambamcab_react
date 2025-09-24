import RequireAuth from './RequireAuth'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from '../auth/Login/Login'
import Sidebar from '../components/Sidebar'
import Register from '../auth/Register/Register'
import AuthLayout from '../auth/AuthLayout'
import Notifications from '../pages/Notifications/Notifications'
import IndividualRegistration from '../auth/register/IndividualRegistration/IndividualRegistration'
import CompanyRegistration from '../auth/register/CompanyRegistration/CompanyRegistration'
import BambamHub from '../pages/BambamHub/BambamHub'
import BamBamHubDetail from '../pages/BambamHub/BamBamHubDetail'
import DriverVehicleAllocate from '../pages/DriverVehicleAllocate/DriverVehicleAllocate'
import YourPerformance from '../pages/YourPerformance/YourPerformance'
import TripLogs from '../pages/TripLogs/TripLogs'
import DriverAllocate from '../pages/DriverVehicleAllocate/Components/DriverAllocate'
import VehicleAllocate from '../pages/DriverVehicleAllocate/Components/VehicleAllocate'
import TripLogsDetails from '../pages/TripLogs/TripLogsDetails'
import RideReviews from '../pages/RideReviews/RideReviews'
import RideReviewsDetails from '../pages/RideReviews/RideReviewsDetails'
import FineBoard from '../pages/FineBoard/FineBoard'
import EarningsVault from '../pages/EarningsVault/EarningsVault'
import ManageDrivers from '../pages/ManageDrivers/ManageDrivers'
import AddEditDrivers from '../pages/ManageDrivers/AddEditDrivers'
import DriverDetails from '../pages/ManageDrivers/DriverDetails'
import ManageVehicles from '../pages/ManageVehicles/ManageVehicles'
import VehicleDetails from '../pages/ManageVehicles/VehicleDetails'
import AddEditVehicles from '../pages/ManageVehicles/AddEditVehicles'
import ReviewAccount from '../auth/ReviewAccount'
import Upcoming from '../pages/TripLogs/Components/Upcoming'
import Completed from '../pages/TripLogs/Components/Completed'
import Ongoing from '../pages/TripLogs/Components/Ongoing'
import Cancelled from '../pages/TripLogs/Components/Cancelled'
import Support from '../pages/Support/Support'
import SupportDetails from '../pages/Support/SupportDetails'
import AddEditSupport from '../pages/Support/AddEditSupport'
import PersonalInfo from '../pages/PersonalInfo/PersonalInfo'

const AllRoutes = () => {
    return (
        <>
            <Routes>
                <Route element={<AuthLayout />}>
                    <Route path="/" element={<Login />} />
                    <Route path="register" element={<Register />} />
                    <Route path='individual-registration' element={<IndividualRegistration />} />
                    <Route path='company-registration' element={<CompanyRegistration />} />
                    <Route path='review-account' element={<ReviewAccount />} />
                </Route>

                <Route element={<RequireAuth />}>
                    <Route element={<Sidebar />} >
                        <Route path="/" element={<Navigate to="/bambam-hub" />} />
                        {/* Notification */}
                        <Route path="/notification" element={<Notifications />} />
                        {/* Personal Information */}
                        <Route path="/personal-info" element={<PersonalInfo />} />

                        {/* BamBam Hub */}
                        <Route path="bambam-hub" index element={<BambamHub />} />
                        <Route path="bambam-hub/details/:id" index element={<BamBamHubDetail />} />

                        {/* Driver & Vehicle Allocate */}
                        <Route path='driver-vehicle-allocate' element={<DriverVehicleAllocate />} />
                        <Route path='driver-vehicle-allocate/driver-allocate/:id' element={<DriverAllocate />} />
                        <Route path='driver-vehicle-allocate/vehicle-allocate/:id' element={<VehicleAllocate />} />

                        {/* Your Performance */}
                        <Route path="your-performance" element={<YourPerformance />} />

                        {/* Trip Logs */}
                        <Route path="trip-logs" element={<TripLogs />} >
                            <Route index element={<Navigate to="upcoming" />} />
                            <Route path='upcoming' element={<Upcoming />} />
                            <Route path='completed' element={<Completed />} />
                            <Route path='ongoing' element={<Ongoing />} />
                            <Route path='cancelled' element={<Cancelled />} />
                        </Route>
                        <Route path="trip-logs/details/:id" element={<TripLogsDetails />} />

                        {/* Ride Reviews */}
                        <Route path="ride-reviews" element={<RideReviews />} />
                        <Route path="ride-reviews/details/:id" element={<RideReviewsDetails />} />

                        {/* Fine Board */}
                        <Route path="fine-board" element={<FineBoard />} />

                        {/* Earnings Vault */}
                        <Route path="earnings-vault" element={<EarningsVault />} />

                        {/* Manage Drivers */}
                        <Route path="manage-drivers" element={<ManageDrivers />} />
                        <Route path="manage-drivers/create" element={<AddEditDrivers />} />
                        <Route path="manage-drivers/edit/:id" element={<AddEditDrivers />} />
                        <Route path="manage-drivers/details/:id" element={<DriverDetails />} />

                        {/* Manage Vehicles */}
                        <Route path="manage-vehicles" element={<ManageVehicles />} />
                        <Route path="manage-vehicles/details/*" element={<VehicleDetails />} />
                        <Route path='manage-vehicles/add-edit/*' element={<AddEditVehicles />} />

                        {/* Support Ticket */}
                        <Route path="support" element={<Support />} />
                        <Route path="support/create" element={<AddEditSupport />} />
                        <Route path="support/edit/:id" element={<AddEditSupport />} />
                        <Route path="support/details/:id" element={<SupportDetails />} />


                        {/* Catch-all fallback (optional but useful) */}
                        <Route path={`*`} element={<Navigate to="/bambam-hub" />} />
                    </Route>
                </Route>

            </Routes>
        </>
    )
}

export default AllRoutes