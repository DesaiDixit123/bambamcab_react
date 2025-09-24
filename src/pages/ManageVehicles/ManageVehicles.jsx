import { useState } from 'react'
import Header from '../../components/Header'
import { Dropdown } from 'primereact/dropdown'
import CustomTable from '../../components/CustomTable'
import { assets } from '../../assets/images/assets'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setUrlPathId } from '../../redux/slices/ManageVehiclesSlice'

const ManageVehicles = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [search, setSearch] = useState("")
    const [selectedVehicleType, setSelectedVehicleType] = useState("")
    const VehiclesList = [
        { id: 111 }
    ]
    const Columns = [
        { key: 'vehicleImage', label: 'Vehicle Image', renderCell: (key, row) => <img src={assets.car2} alt="car" /> },
        { key: 'brand', label: 'Brand', renderCell: (key, row) => row.brand },
        { key: 'vehicleType', label: 'Vehicle Type', renderCell: (key, row) => row.vehicleType },
        { key: 'vehicleNumber', label: 'Vehicle Number', renderCell: (key, row) => row.vehicleNumber },
        { key: 'fuelType', label: 'Fuel Type', renderCell: (key, row) => row.fuelType },
        { key: 'vehicleMake', label: 'Vehicle Make', renderCell: (key, row) => row.vehicleMake },
        { key: 'insuranceExpiry', label: 'Insurance Expiry', renderCell: (key, row) => row.insuranceExpiry },
        { key: 'FitnessExpiry', label: 'Fitness Expiry', renderCell: (key, row) => row.fitnessExpiry },
        {
            key: 'actions', label: 'Actions', renderCell: (key, row) => (<div className="flex items-center space-x-2">
                <span className="icon-eye text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1 cursor-pointer" onClick={() => { navigate(`./details/vehicle-info/${row.id}`); dispatch(setUrlPathId(row.id)) }}></span>
                <span className="icon-edit text-center block text-[18px] lg:text-[20px] xl:text-[24px] text-g1 cursor-pointer" onClick={() => { navigate(`./add-edit/vehicle-info/${row.id}`); dispatch(setUrlPathId(row.id)) }}></span>
            </div>)
        }
    ]

    const GetVehicleList = () => {
        const payload = {
            search: search,
            vehicleType: selectedVehicleType
        }
    }


    return (
        <>
            <Header name={"Manage Vehicles"} />
            <div className="pb-5 px-6 space-y-3 lg:space-y-5">
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <div className="flex items-center justify-between">
                        <h6 className="text20 font-semibold text-g1">All Vehicle</h6>
                        <Link to={"./add-edit"} className='btn_primary w-auto'>Add New Vehicle</Link>
                    </div>
                    <div className="flex flex-wrap -mx-1.5">
                        <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[280px] p-1.5">
                            <div className="input_sub bg-white w-full max-w-full flex items-center">
                                <label htmlFor="search">
                                    <span className="icon-search text-g7 block text-[18px] xl:text-[20px] cursor-pointer"></span>
                                </label>
                                <input type="text" id="search" className="w-full outline-none bg-transparent text-d3 pl-2.5 text-g1" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
                            </div>
                        </div>
                        <div className="w-full xs:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-[184px] p-1.5">
                            <Dropdown value={selectedVehicleType} onChange={(e) => setSelectedVehicleType(e.value)} options={[{ label: "All", value: "" }]} optionLabel="label" optionValue='value' placeholder="Vehicle Type" className="w-full flex input_sub" />
                        </div>
                        <div className="w-1/2 xs:w-[105px] p-1.5">
                            <span className="icon-swap text-g1 text-[20px] input_sub text-center cursor-pointer"></span>
                        </div>
                        <div className="w-1/2 xs:w-auto p-1.5 lg:p-2 2xl:p-3 xl:ml-auto">
                            <button className="excel_btn flex items-center justify-center md:justify-normal space-x-1">
                                <img src={assets.excel_icon} alt="" className='w-[18px] lg:w-[20px] xl:w-[24px] h-[18px] lg:h-[20px] xl:h-[24px]' />
                                <span>Export</span>
                            </button>
                        </div>
                    </div>

                    {/* Custom Table */}
                    <CustomTable columns={Columns} isPagination={true} data={VehiclesList} totalRecords={0} handlePageChange={GetVehicleList} />
                </div>
            </div >
        </>
    )
}

export default ManageVehicles