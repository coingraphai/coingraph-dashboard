import NoSearchResult from 'Common/Tabledata/NoSearchResult'
import TableContainer from 'Common/Tabledata/TableContainer'
import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, Col, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux'
import { createSelector } from 'reselect'
import { getTransaction as onGetTransaction } from 'slices/thunk'
import { handleSearchData } from 'Common/Tabledata/SorttingData'
import Spinners from 'Common/Spinner'

const TableTransaction = () => {

    const dispatch = useDispatch<any>();

    const selectCryptoList = createSelector(
        (state: any) => state.Transaction,
        (state) => ({
            transactionList: state.transactionList,
            loading: state.loading
        })
    );

    const { transactionList, loading } = useSelector(selectCryptoList);

    const [transaction, setTransaction] = useState<any>([])
    const [isLoading, setLoading] = useState<boolean>(loading)

    // get data
    useEffect(() => {
        dispatch(onGetTransaction())
    }, [dispatch]);

    useEffect(() => {
        setTransaction(transactionList)
    }, [transactionList])

    // search
    const handleSearch = (ele: any) => {
        let item = ele.value;

        if (item === "All Tasks") {
            setTransaction([...transactionList]);
        } else {
            handleSearchData({ data: transactionList, item: item, setState: setTransaction })
        }
    }


    const columns = useMemo(
        () => [
            {
                header: "#",
                enableColumnFilter: false,
                enableSorting: false,
                // accessorKey: "id",
                cell: (cell: any) => {
                    return (
                        <span className="avatar-xs d-inline-block">
                            <span className={`avatar-title ${cell.row.original.avatarBg} rounded-circle`}>
                                <i className={`bi ${cell.row.original.arrowIcon}`}></i>
                            </span>
                        </span>
                    )
                },
            },
            {
                header: "Transactions ID",
                accessorKey: "transactionId",
                key: "transactionId",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => (
                    <Link to="#!" className="transactionId text-reset">{cell.row.original.transactionId}</Link>
                ),
            },
            {
                header: "Date",
                accessorKey: "date",
                key: "date",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "From",
                accessorKey: "from",
                key: "from",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "To",
                accessorKey: "to",
                key: "to",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Coin",
                accessorKey: "coin",
                key: "coin",
                enableColumnFilter: false,
                enableSorting: true,

            },
            {
                header: "Amount",
                accessorKey: "amount",
                key: "amount",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Status",
                accessorKey: "status",
                key: "status",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => <span className={`badge bg-${cell.row.original.color}-subtle text-${cell.row.original.color} status`}>{cell.getValue()}</span>,
            },
        ], [])

    return (
        <React.Fragment>

            <Row id="transactionList">
                <Col lg={12}>
                    <Card>
                        <Card.Header>
                            <Row className="align-items-center g-3">
                                <Col xxl={3} lg={6} className="me-auto">
                                    <h6 className="card-title">Transactions</h6>
                                    <p className="text-muted mb-0">
                                        Monthly: <b className="text-primary-emphasis">$48,521.95</b> Yearly: <b className="text-primary-emphasis">$1,87,324.97</b>
                                    </p>
                                </Col>
                                <Col xxl={3}>
                                    <div className="search-box">
                                        <input type="text" className="form-control search" placeholder="Search transactionId, date, amount coin etc..." defaultValue='' onChange={(e: any) => handleSearch(e.target)} />
                                        <i className="ri-search-line search-icon"></i>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Header>
                        <Card.Body>
                            {
                                isLoading ? <Spinners setLoading={setLoading} /> :
                                    <>
                                        {transaction && transaction.length > 0 ?
                                            <TableContainer
                                                isPagination={true}
                                                columns={columns}
                                                data={transaction || []}
                                                customPageSize={10}
                                                tableClass="align-middle transaction-table"
                                                isBordered={false}
                                                PaginationClassName="align-items-center justify-content-between row text-center text-sm-start"
                                            />
                                            : <NoSearchResult />
                                        }
                                    </>
                            }

                        </Card.Body>
                    </Card>
                </Col>
            </Row>

        </React.Fragment>
    )
}

export default TableTransaction