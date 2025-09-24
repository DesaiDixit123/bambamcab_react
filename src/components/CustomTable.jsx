import { useState } from 'react'
import { Paginator } from "primereact/paginator";
import PropTypes from "prop-types";

const CustomTable = ({
  columns,
  data,
  isPagination,
  totalRecords,
  handlePageChange,
}) => {
  const [limit, setLimit] = useState(10);
  const [first, setFirst] = useState(0);

  const onPageChange = (event) => {
    const newPage = event ? event?.page + 1 : 1;
    const newLimit = event?.rows || 10;
    const newFirst = event?.first || 1;
    setLimit(newLimit);
    setFirst(newFirst);
    handlePageChange(newPage, newLimit);
  };

  return (
    <>
      <div className="w-full overflow-x-auto custom_table">
        <table className="w-full border-collapse border border-l3">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.length > 0 ?
              data?.map((row, index) => (
                <tr key={index}>{columns.map((column) => (
                  <td key={column.key}>{column.renderCell ? column.renderCell(row[column.key], row) : row[column.key]}</td>
                ))}</tr>
              ))
              : <tr>
                <td colSpan={columns.length}>
                  <div className="w-full bg-white">
                    <div className="w-full flex justify-center p-5 ng-star-inserted">
                      <div className="max-w-8xl w-full rounded-2xl p-10 mx-auto bg-gray_2">
                        <strong className="block text-20 lg:text-24 text-center">No Data Available</strong>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      {isPagination && data?.length > 0 && (
        <div className="border-t border-b3 mt-auto">
          <div className="justify-center items-center flex paginator_custom">
            <Paginator
              className="mx-auto xs:mx-0"
              first={first}
              rows={limit}
              totalRecords={totalRecords}
              rowsPerPageOptions={[10, 20, 50]}
              onPageChange={onPageChange}
            />
          </div>
        </div>
      )}
    </>
  );
};

CustomTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.oneOfType([
      // For grouped columns
      PropTypes.shape({
        group: PropTypes.string.isRequired,
        children: PropTypes.arrayOf(
          PropTypes.shape({
            key: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
            renderCell: PropTypes.func,
          })
        ).isRequired,
      }),
      // For ungrouped columns
      PropTypes.shape({
        key: PropTypes.string.isRequired,
        label: PropTypes.oneOfType([
          PropTypes.string,
          PropTypes.node, // to allow JSX
        ]).isRequired,
        renderCell: PropTypes.func,
      }),
    ])
  ).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  isPagination: PropTypes.bool,
  loading: PropTypes.bool,
  totalRecords: PropTypes.number,
  handlePageChange: PropTypes.func,
};


export default CustomTable