import CustomDropdownToggle from 'Common/CustomDropdownToggle'
import { SorttingData } from 'Common/Tabledata/SorttingData'
import TableContainer from 'Common/Tabledata/TableContainer'
import { Orderdata } from 'Common/data'
import React, { useMemo, useState } from 'react'
import { Badge, Card, Col, Dropdown } from 'react-bootstrap'
import { Link } from 'react-router-dom'

interface OrderDataType {
    id: number,
    date: string,
    orderid: string,
    shop: string,
    customer: string,
    product: string,
    amount: string,
    status: string,
    color: string,
    rating: string,
}

const LatestOrder = () => {
    const [ordersData, setOrdersData] = useState<OrderDataType[]>(Orderdata);
    const [sortData, setSortData] = useState<string>('Order Date');

    const handleSort = (value: string) => {
        setSortData(value);
        if (value === "Order Date") {
            SorttingData({ data: Orderdata, item: "date", setState: setOrdersData })
        } else if (value === "Order id") {
            SorttingData({ data: Orderdata, item: "orderid", setState: setOrdersData })
        } else if (value === "Amount") {
            SorttingData({ data: Orderdata, item: "amount", setState: setOrdersData })
        } else {
            SorttingData({ data: Orderdata, item: "status", setState: setOrdersData })
        }
    }


    const columns = useMemo(
        () => [
            {
                header: "Order Date",
                accessorKey: "date",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Order ID",
                accessorKey: "orderid",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => {
                    return (
                        <Link to={"/apps-ecommerce-order-overview"} className="fw-medium link-primary">{cell.getValue()}</Link>
                    );
                },
            },
            {
                header: "Shop",
                accessorKey: "shop",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => {
                    return (
                        <img src={cell.getValue()} alt="" className="avatar-xxs rounded-circle" />
                    );
                }
            },
            {
                header: "Customers",
                accessorKey: "customer",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Products",
                accessorKey: "product",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Amount",
                accessorKey: "amount",
                enableColumnFilter: false,
                enableSorting: true,
                // Cell: (cell: any) => (
                //     <span className="fw-medium">{cell.row.original.amount}</span>
                // )
            },
            {
                header: "Status",
                accessorKey: "status",
                enableColumnFilter: false,
                enableSorting: true,
                // Cell: (cell: any) => <Badge bg={`${cell.row.original.color}-subtle`} text={cell.row.original.color} className="status">{cell.row.original.status}</Badge>,
                cell: (cell: any) => {
                    switch (cell.getValue()) {
                        case "Pending":
                            return (<Badge bg="warning-subtle" text="warning"> {cell.getValue()}</Badge>);
                        case "New":
                            return (<Badge bg="secondary-subtle" text="secondary"> {cell.getValue()}</Badge>);
                        case "Delivered":
                            return (<Badge bg="success-subtle" text="success"> {cell.getValue()}</Badge>);
                        case "Out of Delivered":
                            return (<Badge bg="danger-subtle" text="danger"> {cell.getValue()}</Badge>);
                        case "Shipping":
                            return (<Badge bg="primary-subtle" text="primary"> {cell.getValue()}</Badge>);
                    }
                },
            },
            {
                header: "Rating",
                accessorKey: "rating",
                enableColumnFilter: false,
                enableSorting: false,
                cell: (cell: any) => {
                    return (<h5 className='fs-md fw-medium mb-0'>
                        <i className='ph-star align-baseline text-warning'></i> {cell.getValue()}
                    </h5>);
                },
            },
        ], [])
    return (
        <React.Fragment>
            <Col lg={12}>
                <Card id="contactList">
                    <Card.Header className="align-items-center d-flex">
                        <h4 className="card-title mb-0 flex-grow-1">Latest Orders</h4>
                        <div className="flex-shrink-0">
                            <Dropdown className="card-header-dropdown sortble-dropdown">

                                <Dropdown.Toggle id="sortDropdown" variant='a' className='text-reset dropdown-btn' as={CustomDropdownToggle}>
                                    <span className="fw-semibold text-uppercase">Sort by: </span>
                                    <span className="text-muted dropdown-title">{sortData}</span>
                                    <i className="bi bi-chevron-down ms-1"></i>
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="dropdown-menu-end">
                                    <Dropdown.Item className="sort" data-sort="order_date" onClick={() => handleSort('Order Date')} >
                                        Order Date
                                    </Dropdown.Item>
                                    <Dropdown.Item className="sort" data-sort="order_id" onClick={() => handleSort('Order id')} >
                                        Order ID
                                    </Dropdown.Item>
                                    <Dropdown.Item className="sort" data-sort="amount" onClick={() => handleSort('Amount')} >
                                        Amount
                                    </Dropdown.Item>
                                    <Dropdown.Item className="sort" data-sort="status" onClick={() => handleSort('Status')} >
                                        Status
                                    </Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>

                        </div>
                    </Card.Header>

                    <Card.Body>
                        <TableContainer
                            columns={columns}
                            data={ordersData || []}
                            customPageSize={6}
                            tableClass="table-borderless table-centered align-middle table-nowrap mb-0 transaction-table"
                            isBordered={false}
                            theadClass="text-muted table-light"
                            isPagination={false}
                        />
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default LatestOrder