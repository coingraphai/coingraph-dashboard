import React from 'react'
import { Card, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { Onlinestore } from './Charts'
import CountUp from 'react-countup'

const OnlineStore = () => {
    return (
        <React.Fragment>
            <Col xl={4} lg={6}>
                <Card className="card-height-100">
                    <Card.Header className="d-flex">
                        <h4 className="card-title mb-0 flex-grow-1">Online Store</h4>
                        <div className="flex-shrink-0">
                            <Link to="#" className="text-decoration-underline">View Report <i className="bi bi-arrow-right align-baseline ms-1"></i></Link>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                                <h3 className="text-secondary"><CountUp className="counter-value" start={0} end={6492}></CountUp> <small className="text-muted fw-normal fs-sm">Sales</small></h3>
                                <p className="text-muted fs-xs text-uppercase">Compared to offline store</p>
                            </div>
                            <div className="flex-shrink-0">
                                <span className="text-success"><i className="bi bi-arrow-up-right align-baseline me-1"></i> 3.41%</span>
                            </div>
                        </div>
                        <Onlinestore dataColors='["--tb-primary"]'  />
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default OnlineStore