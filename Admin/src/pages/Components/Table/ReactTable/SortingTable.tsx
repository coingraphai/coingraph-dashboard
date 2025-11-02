import TableContainer from 'Common/Tabledata/TableContainer';
import React, { useMemo} from 'react';



const SortingTable = () => {
    const sortingTable =
      [
        { id: "10", name: "Tyrone", email: "tyrone@example.com", designation: "Senior Response Liaison", company: "Raynor, Rolfson and Daugherty", location: "Qatar" },
        { id: "09", name: "Cathy", email: "cathy@example.com", designation: "Customer Data Director", company: "Ebert, Schamberger and Johnston", location: "Mexico" },
        { id: "08", name: "Patsy", email: "patsy@example.com", designation: "Dynamic Assurance Director", company: "Streich Group", location: "Niue" },
        { id: "07", name: "Kerry", email: "kerry@example.com", designation: "Lead Applications Associate", company: "Feeney, Langworth and Tremblay", location: "Niger" },
        { id: "06", name: "Traci", email: "traci@example.com", designation: "Corporate Identity Director", company: "Koelpin - Goldner", location: "Vanuatu" },
        { id: "05", name: "Noel", email: "noel@example.com", designation: "Customer Data Director", company: "Howell - Rippin", location: "Germany" },
        { id: "04", name: "Robert", email: "robert@example.com", designation: "Product Accounts Technician", company: "Hoeger", location: "San Marino" },
        { id: "03", name: "Shannon", email: "shannon@example.com", designation: "Legacy Functionality Associate", company: "Zemlak Group", location: "South Georgia" },
        { id: "02", name: "Harold", email: "harold@example.com", designation: "Forward Creative Coordinator", company: "Metz Inc", location: "Iran" },
        { id: "01", name: "Jonathan", email: "jonathan@example.com", designation: "Senior Implementation Architect", company: "Hauck Inc", location: "Holy See" }
      ]
  
    const columns = useMemo(
      () => [
        {
          header: "Name",
          accessorKey: "name",
          enableColumnFilter: false,
          enableSorting: true,
        },
        {
          header: "Email",
          accessorKey: "email",
          enableColumnFilter: false,
          enableSorting: true,
        },
        {
          header: "Designation",
          accessorKey: "designation",
          enableColumnFilter: false,
          enableSorting: true,
        },
        {
          header: "Company",
          accessorKey: "company",
          enableColumnFilter: false,
          enableSorting: true,
        },
        {
          header: "Location",
          accessorKey: "location",
          enableColumnFilter: false,
          enableSorting: true,
        }
      ],
      []
    );
  
    return (
      <React.Fragment >
    <React.Fragment>
            <TableContainer
                columns={columns}
                data={sortingTable || []}
                customPageSize={10}
                tableClass="table-border table-centered align-middle table-nowrap mb-0 transaction-table"
                isBordered={false}
                theadClass="text-muted table-light"
                isPagination={false}
            />
        </React.Fragment>
      </React.Fragment >
    );
  };

  export default SortingTable;