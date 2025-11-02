import NoSearchResult from 'Common/Tabledata/NoSearchResult'
import TableContainer from 'Common/Tabledata/TableContainer'
import { TransactionData } from 'Common/data'
import React, { useMemo } from 'react'
import { Card, Col, Image, Row, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const MyWallet = () => {
    const columns = useMemo(
        () => [
            {
                header: "Date",
                accessorKey: "date",
                key: "date",
                enableColumnFilter: false,
                enableSorting: true,

            },
            {
                header: "Transaction",
                accessorKey: "transaction",
                key: "transaction",
                enableColumnFilter: false,
                enableSorting: true,
                Cell: (cell: any) => (
                    <Link to="/#" className="fw-medium link-primary">#TBJ{cell.row.original.transaction}</Link>
                ),
            },
            {
                header: "Coin",
                accessorKey: "coin",
                key: "coin",
                enableColumnFilter: false,
                enableSorting: true,
                Cell: (cell: any) => (
                    <div className="d-flex align-items-center gap-2">
                        <Image src={cell.row.original.icon} alt="" className="avatar-xxs rounded-circle" />
                        <Link to="/#" className="text-reset fw-medium coinName">{cell.row.original.coin}</Link>
                    </div>
                ),
            },
            {
                header: "Type",
                accessorKey: "type",
                key: "type",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Amount",
                accessorKey: "amount",
                key: "amount",
                enableColumnFilter: false,
                enableSorting: true,
                Cell: (cell: any) => <span className="fw-medium">{cell.row.original.amount}</span>,
            },
            {
                header: "Status",
                accessorKey: "status",
                key: "status",
                enableColumnFilter: false,
                enableSorting: true,
                Cell: (cell: any) => <span className={`badge bg-${cell.row.original.color}-subtle text-${cell.row.original.color} status`}>{cell.row.original.status}</span>,
            },
        ], [])
    return (
        <React.Fragment>
            <Tab.Pane eventKey="myWallets-tab" className="fade show">
                <Row>
                    <Col lg={4}>
                        <Card className="border bg-secondary border-secondary-subtle">
                            <Card.Body>
                                <h6 className="text-success fs-xs float-end mb-0">
                                    <i className="ph ph-trend-up fs-sm align-middle me-1"></i> +16.09 %
                                </h6>
                                <div>
                                    <p className="text-uppercase fw-medium text-white text-opacity-75 text-truncate fs-sm">Total Revenue</p>
                                    <h4 className="fw-semibold text-white mb-0">$<span className="counter-value">32,697.33</span></h4>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col lg={4}>
                        <Card className="border">
                            <Card.Body>
                                <h6 className="text-success fs-xs float-end mb-0">
                                    <i className="ph ph-trend-up fs-sm align-middle me-1"></i> +06.25 %
                                </h6>
                                <div>
                                    <p className="text-uppercase fw-medium text-muted text-truncate fs-sm">Total Income</p>
                                    <h4 className="fw-semibold mb-0">$<span className="counter-value" >10,326.79</span></h4>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col lg={4}>
                        <Card className="border">
                            <Card.Body>
                                <h6 className="text-danger fs-xs float-end mb-0">
                                    <i className="ph ph-trend-up fs-sm align-middle me-1"></i> +03.17 %
                                </h6>
                                <div>
                                    <p className="text-uppercase fw-medium text-muted text-truncate fs-sm">Total Expense</p>
                                    <h4 className="fw-semibold mb-0">$<span className="counter-value">3,547.32</span></h4>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <div className="d-flex align-items-center gap-2 flex-wrap mb-3">
                    <h6 className="card-title flex-grow-1 mb-0">Transactions History</h6>
                    <div className="flex-shrink-0">
                        <button className="btn btn-primary">View All</button>
                    </div>
                </div>
                <div id="transactionsList">

                    {TransactionData && TransactionData.length > 0 ?
                        <TableContainer
                            isPagination={true}
                            columns={columns}
                            data={TransactionData || []}
                            customPageSize={5}
                            tableClass="table-centered align-middle table-nowrap mb-0 transaction-table"
                            isBordered={false}
                            theadClass="text-muted table-light"
                            PaginationClassName="align-items-center mt-4 justify-content-between row text-center text-sm-start"
                        />
                        : <NoSearchResult />
                    }
                </div>

            </Tab.Pane>
        </React.Fragment>
    )
}

export default MyWallet