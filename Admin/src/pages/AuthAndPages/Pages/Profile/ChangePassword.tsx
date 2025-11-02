
import TableContainer from 'Common/Tabledata/TableContainer'
import { ChangePassData } from 'Common/data'
import React, { useMemo } from 'react'
import { Button, Col, Form, Row, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const ChangePassword = () => {


    const columns = useMemo(
        () => [
            {
                header: "Mobile",
                accessorKey: "mobile",
                enableColumnFilter: false,
                Cell: (cell: any) => (
                    <i className={`bi bi-${cell.row.original.icon} align-baseline me-1`}></i>
                )
            },
            {
                header: "IP Address",
                accessorKey: "ip",
                enableColumnFilter: false,
            },
            {
                header: "Date",
                accessorKey: "date",
                enableColumnFilter: false,
            },
            {
                header: "Address",
                accessorKey: "address",
                enableColumnFilter: false,
            },
            {
                header: <i className="ri-logout-box-r-line"></i>,
                accessorKey: "status",
                enableColumnFilter: false,
                Cell: (cell: any) => (
                    <Link to="/#" className="icon-link icon-link-hover">Logout <i className="bi bi-box-arrow-right"></i></Link>
                )
            }
        ], [])

    return (
        <React.Fragment>
            <Tab.Pane eventKey="changePassword-tab" className="fade show">
                <h6 className="card-title mb-3">Changes Password</h6>
                <Form action="/pages-profile-settings">
                    <Row className="g-2 justify-content-lg-between align-items-center">
                        <Col lg={4}>
                            <div className="auth-pass-inputgroup">
                                <Form.Label htmlFor="oldpasswordInput" className="form-label">Old Password*</Form.Label>
                                <div className="position-relative">
                                    <Form.Control type="password" className="password-input" id="oldpasswordInput" placeholder="Enter current password" defaultValue="123456" />
                                    <button className="btn btn-link position-absolute top-0 end-0 text-decoration-none text-muted password-addon" type="button"><i className="ri-eye-fill align-middle"></i></button>

                                </div>
                            </div>
                        </Col>

                        <Col lg={4}>
                            <div className="auth-pass-inputgroup">
                                <Form.Label htmlFor="password-input" className="form-label">New Password*</Form.Label>
                                <div className="position-relative">
                                    <Form.Control type="password" className="password-input" id="password-input" placeholder="Enter new password" pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}" required defaultValue="123456" />
                                    <button className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted password-addon" type="button"><i className="ri-eye-fill align-middle"></i></button>
                                </div>

                            </div>
                        </Col>

                        <Col lg={4}>
                            <div className="auth-pass-inputgroup">
                                <Form.Label htmlFor="confirm-password-input" className="form-label">Confirm Password*</Form.Label>
                                <div className="position-relative">
                                    <Form.Control type="password" className="password-input" id="confirm-password-input" placeholder="Confirm password" pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}" required defaultValue="123456" />
                                    <button className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted password-addon" type="button"><i className="ri-eye-fill align-middle"></i></button>
                                </div>
                            </div>
                        </Col>
                        <div className="d-flex align-items-center justify-content-between">
                            <Link to="/#" className="link-primary text-decoration-underline">Forgot Password ?</Link>
                            <div className="">

                                <Button type="submit" className="btn btn-success">Change Password</Button>
                            </div>
                        </div>
                    </Row>
                </Form>
                <div className="mt-4 mb-4 pb-3 border-bottom d-flex justify-content-between align-items-center">
                    <h5 className="card-title  mb-0">Login History</h5>
                    <div className="flex-shrink-0">
                        <button type="button" className="btn btn-secondary">All Logout</button>
                    </div>
                </div>

                <Row>
                    <Col lg={12}>
                        <div className="table-responsive">

                            <TableContainer
                                columns={columns}
                                data={ChangePassData || []}
                                tableClass="table-borderless align-middle table-nowrap mb-0 transaction-table"
                                isBordered={false}
                                theadClass="table-light"
                                customPageSize={7}
                                isPagination={false}
                            />


                        </div>
                    </Col>
                </Row>


            </Tab.Pane>
        </React.Fragment>
    )
}

export default ChangePassword