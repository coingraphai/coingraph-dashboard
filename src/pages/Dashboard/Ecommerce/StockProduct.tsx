import CustomDropdownToggle from 'Common/CustomDropdownToggle'
import { StockProductdata } from 'Common/data'
import React from 'react'
import { Card, Col, Dropdown, Image, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const StockProduct = () => {
    return (
        <React.Fragment>
            <Col xl={7}>
                <Card>
                    <Card.Header className="align-items-center d-flex">
                        <h4 className="card-title mb-0 flex-grow-1">Stock Products</h4>
                        <div className="flex-shrink-0">
                            <Dropdown className="card-header-dropdown">
                                <Dropdown.Toggle variant="a" id="sort-by-dropdown" className='text-reset dropdown-btn' as={CustomDropdownToggle}>
                                    <span className="fw-semibold text-uppercase">Sort by: </span>
                                    <span className="text-muted">Today <i className="bi bi-chevron-down align-baseline ms-1"></i></span>
                                </Dropdown.Toggle>

                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#">Today</Dropdown.Item>
                                    <Dropdown.Item href="#">Yesterday</Dropdown.Item>
                                    <Dropdown.Item href="#">Last 7 Days</Dropdown.Item>
                                    <Dropdown.Item href="#">Last 30 Days</Dropdown.Item>
                                    <Dropdown.Item href="#">This Month</Dropdown.Item>
                                    <Dropdown.Item href="#">Last Month</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </Card.Header>

                    <Card.Body>
                        <div className="table-responsive table-card">
                            <Table className="table table-hover table-centered align-middle table-nowrap mb-0">
                                <tbody>
                                    {(StockProductdata || []).map((item: any, key: number) => (
                                        <tr key={key}>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="avatar-sm me-2">
                                                        <div className="avatar-title bg-light rounded">
                                                            <Image src={item.img} alt="" className="img-fluid d-block avatar-xs" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h6 className="mb-1"><Link to="#" className="text-reset">{item.label}</Link></h6>
                                                        <span className="text-muted">{item.date}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <h6 className="mb-1">${item.price}</h6>
                                                <span className="text-muted">Price</span>
                                            </td>
                                            <td>
                                                <h6 className="mb-1">{item.orders}</h6>
                                                <span className="text-muted">Orders</span>
                                            </td>
                                            <td>
                                                <h6 className="mb-1">{item.stock ? item.stock : <span className="badge bg-danger-subtle  text-danger">Out of stock</span>} </h6>
                                                <span className="text-muted">Stock</span>
                                            </td>
                                            <td>
                                                <h6 className="mb-1">${item.amount}</h6>
                                                <span className="text-muted">Amount</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                        <div className="align-items-center mt-4 pt-2 justify-content-between row text-center text-sm-start">
                            <div className="col-sm">
                                <div className="text-muted">
                                    Showing <span className="fw-semibold">5</span> of <span className="fw-semibold">25</span> Results
                                </div>
                            </div>
                            <div className="col-sm-auto  mt-3 mt-sm-0">
                                <ul className="pagination pagination-separated pagination-sm mb-0 justify-content-center">
                                    <li className="page-item disabled">
                                        <Link to="#" className="page-link">←</Link>
                                    </li>
                                    <li className="page-item">
                                        <Link to="#" className="page-link">1</Link>
                                    </li>
                                    <li className="page-item active">
                                        <Link to="#" className="page-link">2</Link>
                                    </li>
                                    <li className="page-item">
                                        <Link to="#" className="page-link">3</Link>
                                    </li>
                                    <li className="page-item">
                                        <Link to="#" className="page-link">→</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </Col>

        </React.Fragment>
    )
}

export default StockProduct