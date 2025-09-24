
import Header from '../../components/Header'
import { NavLink, Outlet } from 'react-router-dom'

const TripLogs = () => {

    return (
        <>
            <Header name={"Trip Logs"} />
            <div className="pb-5 px-6">
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <h6 className="text20 font-semibold text-g1">All Trips History</h6>
                    <div className="bg-white border border-l2 rounded-xl p-3">
                        <ul className="flex items-center space-x-2.5 xl:space-x-4 overflow-x-auto">
                            <li>
                                <NavLink to="../trip-logs/upcoming" className={({ isActive }) => `inline-block whitespace-nowrap py-1.5 xl:py-2.5 px-2 xl:px-3.5 rounded-xl text-12 lg:text-14 xl:text-16 font-semibold ${isActive ? "bg-primary text-white" : "text-g1"}`}>Upcoming</NavLink>
                            </li>
                            <li>
                                <NavLink to="../trip-logs/ongoing" className={({ isActive }) => `inline-block whitespace-nowrap py-1.5 xl:py-2.5 px-2 xl:px-3.5 rounded-xl text-12 lg:text-14 xl:text-16 font-semibold ${isActive ? "bg-primary text-white" : "text-g1"}`}>Ongoing</NavLink>
                            </li>
                            <li>
                                <NavLink to="../trip-logs/completed" className={({ isActive }) => `inline-block whitespace-nowrap py-1.5 xl:py-2.5 px-2 xl:px-3.5 rounded-xl text-12 lg:text-14 xl:text-16 font-semibold ${isActive ? "bg-primary text-white" : "text-g1"}`}>Completed</NavLink>
                            </li>
                            <li>
                                <NavLink to="../trip-logs/cancelled" className={({ isActive }) => `inline-block whitespace-nowrap py-1.5 xl:py-2.5 px-2 xl:px-3.5 rounded-xl text-12 lg:text-14 xl:text-16 font-semibold ${isActive ? "bg-primary text-white" : "text-g1"}`}>Cancelled</NavLink>
                            </li>
                        </ul>
                    </div>

                    <Outlet />

                </div>
            </div>
        </>
    )
}

export default TripLogs