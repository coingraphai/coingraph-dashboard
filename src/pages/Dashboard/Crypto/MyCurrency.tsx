import { SorttingData, sortElementsById } from 'Common/Tabledata/SorttingData'
import TableContainer from 'Common/Tabledata/TableContainer'
import { CurrencyData } from 'Common/data/cryptoData'
import React, { useEffect, useMemo, useState } from 'react'
import { Card, Col, Dropdown, Image } from 'react-bootstrap'
import { Link } from 'react-router-dom'

interface CurrencyType {
    id: number,
    name: string,
    img: string,
    price: string,
    change: number,
    color: string,
    coin: number,
    action: string
}
interface columnType {
    header: string,
    accessorKey: string,
    enableColumnFilter: boolean,
    enableSorting: boolean,
    Cell?: (cell: any) => JSX.Element
}

const MyCurrency = () => {

    const [sortby, setSortBy] = useState<string>('Get Report');
    const [sortedData, setSortedData] = useState<CurrencyType[]>();

    const handleSort = (column: string) => {
        setSortBy(column)
        if (column === "Download Report") {
            SorttingData({ data: CurrencyData, item: "name", setState: setSortedData })
        } else if (column === "Export") {
            SorttingData({ data: CurrencyData, item: "color", setState: setSortedData })
        } else if (column === "Import") {
            sortElementsById({ data: CurrencyData, item: "coin", setState: setSortedData })
        } else {
            sortElementsById({ data: CurrencyData, item: "change", setState: setSortedData })
        }
    };
    useEffect(() => {
        setSortedData(CurrencyData)
    }, [])

    const columns: columnType[] = useMemo(
        () => [
            {
                header: "Coin Name",
                accessorKey: "name",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => {
                    return (
                        <div className="d-flex align-items-center">
                            <div className="me-2">
                                <Image src={cell.row.original.img} alt="" className="avatar-xxs" />
                            </div>
                            <div>
                                <Link to="/apps-crypto-coin-overview"><h6 className="fs-md mb-0 coin_name">{cell.getValue()}</h6></Link>
                            </div>
                        </div>
                    )
                }
            },
            {
                header: "Price",
                accessorKey: "price",
                enableColumnFilter: false,
                enableSorting: true,

            },
            {
                header: "24h Change",
                accessorKey: "change",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => (
                    <h6 className={`text-${cell.row.original.color} fs-xs mb-0 24h_change`}> {cell.row.original.change} </h6>
                )
            },
            {
                header: "Total Coin",
                accessorKey: "coin",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Actions",
                accessorKey: "action",
                enableColumnFilter: false,
                enableSorting: false,
                cell: (cell: any) => {
                    return (
                        <Link to="/apps-crypto-exchange" className="btn btn-sm btn-subtle-primary">{cell.row.original.action}</Link>
                    )
                }
            },

        ], [])
    return (
        <React.Fragment>
            <Col lg={6}>
                <Card id="leadsList">
                    <div className="card-header align-items-center d-flex">
                        <h4 className="card-title mb-0 flex-grow-1">My Currencies</h4>
                        <div className="flex-shrink-0">
                            <button className="btn btn-subtle-primary btn-sm">24H</button>
                        </div>
                        <div className="flex-shrink-0 ms-2">
                            <Dropdown className="dropdown card-header-dropdown">

                                <Dropdown.Toggle
                                    className='arrow-none'
                                    variant="subtle-secondary"
                                    size="sm"
                                    id="dropdownMenu"
                                >
                                    {sortby}<i className="bi bi-chevron-down align-middle ms-1"></i>
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="dropdown-menu-end" variant='a'>
                                    <Dropdown.Item href="#" onClick={() => handleSort('Download Report')}>Download Report</Dropdown.Item>
                                    <Dropdown.Item href="#" onClick={() => handleSort('Export')}>Export</Dropdown.Item>
                                    <Dropdown.Item href="#" onClick={() => handleSort('Import')}>Import</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>

                        </div>
                    </div>

                    <Card.Body>
                        <TableContainer
                            isPagination={true}
                            columns={columns}
                            data={sortedData || []}
                            customPageSize={5}
                            tableClass="table-hover table-borderless table-centered align-middle table-nowrap mb-0 transaction-table"
                            isBordered={false}
                            theadClass="text-muted border-top"
                            PaginationClassName='align-items-center mt-2 row'
                        />

                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default MyCurrency