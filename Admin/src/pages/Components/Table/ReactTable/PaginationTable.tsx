import TableContainer from 'Common/Tabledata/TableContainer';
import React, { useMemo } from 'react';

const PaginationTable = () => {
  const paginationTable =
    [{ id: "#VL2111", name: "Jonathan", date: "07 Oct, 2021", total: "$24.05", status: "Paid" },
    { id: "#VL2110", name: "Harold", date: "07 Oct, 2021", total: "$26.15", status: "Paid" },
    { id: "#VL2109", name: "Shannon", date: "06 Oct, 2021", total: "$21.25", status: "Refund" },
    { id: "#VL2108", name: "Robert", date: "05 Oct, 2021", total: "$25.03", status: "Paid" },
    { id: "#VL2107", name: "Noel", date: "05 Oct, 2021", total: "$22.61", status: "Paid" },
    { id: "#VL2106", name: "Traci", date: "04 Oct, 2021", total: "$24.05", status: "Paid" },
    { id: "#VL2105", name: "Kerry", date: "04 Oct, 2021", total: "$26.15", status: "Paid" },
    { id: "#VL2104", name: "Patsy", date: "04 Oct, 2021", total: "$21.25", status: "Refund" },
    { id: "#VL2103", name: "Cathy", date: "03 Oct, 2021", total: "$22.61", status: "Paid" },
    { id: "#VL2102", name: "Tyrone", date: "03 Oct, 2021", total: "$25.03", status: "Paid" }]

  const columns = useMemo(
    () => [
      {
        header: "ID",
        accessorKey: "id",
        enableColumnFilter: false,
        cell: (cellProps: any) => {
          return (
            <a href="/#">
                {cellProps.getValue()}
            </a>
          )
        }
      },

      {
        header: "Name",
        accessorKey: "name",
        enableColumnFilter: false,

      },
      {
        header: "Date",
        accessorKey: "date",
        enableColumnFilter: false,

      },
      {
        header: "Total",
        accessorKey: "total",
        enableColumnFilter: false,

      },
      {
        header: "Status",
        enableColumnFilter: false,
        accessorKey: "status",
        cell: (cellProps: any) => {
          switch (cellProps.row.original.status) {
            case "Paid":
              return (<span className="badge bg-success-subtle text-success text-uppercase"> {cellProps.row.original.status}</span>)
            case "Refund":
              return (<span className="badge bg-warning-subtle text-warning text-uppercase"> {cellProps.row.original.status}</span>)
            default:
              return (<span className="badge bg-danger-subtle text-danger text-uppercase"> {cellProps.row.original.status}</span>)
          }
        },
      },
      {
        header: "Actions",
        enableColumnFilter: false,
        // accessorKey: ,
        cell: () => {
          return (
            <React.Fragment>
              <button type='button' className='btn btn-sm'>Details</button>
            </React.Fragment>
          )
        },
      },
    ],
    []
  );

  return (
    <React.Fragment >
      <TableContainer
        columns={columns}
        data={paginationTable || []}
        customPageSize={5}
        tableClass="table-border table-centered align-middle table-nowrap mb-0 transaction-table"
        isBordered={false}
        theadClass="text-muted table-light"
        isPagination={true}
        PaginationClassName="align-items-center mt-3 justify-content-between row text-center text-sm-start"
      />
    </React.Fragment >
  );
};

export default PaginationTable;