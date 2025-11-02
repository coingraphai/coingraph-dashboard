import React from 'react'
import { Card, Col, Image, Row } from 'react-bootstrap'
import img from "assets/images/dashboard-plan.png"
import { Link } from 'react-router-dom'
import { ConversionChart } from './Charts'

const Conversions = () => {
    return (
        <React.Fragment>
            <Col xl={4}>
                <Card className="card-primary">
                    <Card.Body>
                        <Image src={img} alt="" height="95" className="float-end" />
                        <h6 className="card-title text-reset">Need More Start</h6>
                        <p className="opacity-75">Upgrade to pro for added benefits by judia.</p>
                        <Link to="/pages-pricing" className="btn btn-info">Upgrade Plan</Link>
                    </Card.Body>
                </Card>
                <Card>
                    <Card.Header>
                        <h5 className="card-title mb-0">Conversions</h5>
                    </Card.Header>
                    <Card.Body>
                        <Row className="mb-3 g-3">
                            <Col lg={6}>
                                <div className="d-flex gap-2 align-items-center">
                                    <div className="avatar-sm">
                                        <div className="avatar-title rounded bg-success-subtle text-success fs-2xl">
                                            <i className="bi bi-database-down"></i>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 className="fs-lg">$15,452</h5>
                                        <p className="text-muted mb-0">Income</p>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={6}>
                                <div className="d-flex gap-2 align-items-center">
                                    <div className="avatar-sm">
                                        <div className="avatar-title rounded bg-danger-subtle text-danger fs-2xl">
                                            <i className="bi bi-database-up"></i>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 className="fs-lg">$11,341.32</h5>
                                        <p className="text-muted mb-0">Expense</p>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        <ConversionChart dataColors='["--tb-secondary", "--tb-danger"]' />
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default Conversions