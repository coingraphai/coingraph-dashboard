import TableContainer from 'Common/Tabledata/TableContainer';
import { tabledata } from 'Common/data';
import React, { useMemo } from 'react'
interface columnsTYpe {
    header: string;
    accessorKey?: string;
    key: string;
    enableColumnFilter: boolean;
}

const Cointabledata = () => {

    const columns: columnsTYpe[] = useMemo(
        () => [
            {
                header: "Price",
                accessorKey: "price",
                key: "price",
                enableColumnFilter: false,
            },
            {
                header: "Amount",
                accessorKey: "amount",
                key: "amount",
                enableColumnFilter: false,
            },
            {
                header: "Total",
                accessorKey: "total",
                key: "total",
                enableColumnFilter: false,
            },
        ], []);
    return (
        <React.Fragment>
            <TableContainer
                isPagination={false}
                columns={columns}
                data={tabledata || []}
                customPageSize={10}
                divClassName="table-responsive table-card"
                tableClass="table table-borderless table-hover table-striped mb-0"
                theadClass="text-uppercase fs-xs text-muted"
                isBordered={false}
            />

        </React.Fragment>
    )
}

export default Cointabledata