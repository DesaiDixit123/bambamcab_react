import React from 'react'
import Header from '../../components/Header'
import CustomTable from '../../components/CustomTable';

const Notifications = () => {
    const Data = [];
    const Columns = [
        { key: "title", label: "Title", renderCell: (key, row) => row.title },
        { key: "body", label: "Body", renderCell: (key, row) => row.body },
        { key: "date", label: "Date", renderCell: (key, row) => row.date },
    ]
    const GetNotificationList = (page = 1, limit = 10) => {
        const payload = {
            page: page,
            limit: limit,
        }
        // Fetch notifications logic here
    }
    return (
        <>
            <Header name="Notifications" />
            <div className="pb-5 px-6">
                <div className="bg-white p-3 lg:p-4 xl:p-5 rounded-xl space-y-3 xl:space-y-5">
                    <h6 className="text20 font-semibold text-g1">Notification List</h6>
                    {/* Custom Table */}
                    <CustomTable data={Data} columns={Columns} isPagination={true} totalRecords={0} handlePageChange={GetNotificationList} />

                </div>
            </div>
        </>
    )
}

export default Notifications