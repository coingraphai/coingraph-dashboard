import React from 'react'
import { Card, Col } from 'react-bootstrap'
import { VectorMap } from '@south-paw/react-vector-maps'
import world from '../../../Common/world.svg.json';
import CountUp from 'react-countup';

const SalesbyCountry = () => {
    return (
        <React.Fragment>

            <Col xl={5}>

                <Card>
                    <Card.Header className=" align-items-center d-flex">
                        <h4 className="card-title mb-0 flex-grow-1">Sales by Countries</h4>
                        <div className="flex-shrink-0">
                            <button type="button" className="btn btn-subtle-primary btn-sm">
                                Export Report
                            </button>
                        </div>
                    </Card.Header>


                    <Card.Body>
                        <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                                <h3 className="text-secondary"><CountUp className="counter-value" start={0} end={53736}></CountUp> <small className="text-muted fw-normal fs-sm">Sales</small></h3>
                                <h6 className="text-muted mb-3 fw-medium fs-xs text-uppercase">Compared to last month</h6>
                            </div>
                            <div className="flex-shrink-0">
                                <span className="text-success"><i className="bi bi-arrow-up-right align-baseline me-1"></i> 1.5%</span>
                            </div>
                        </div>
                        <div id="world-map-line-markers" style={{ height: "330px" }} className="custom-vector-map">
                            <VectorMap {...world} />
                        </div>
                    </Card.Body>

                </Card>
            </Col>

        </React.Fragment>
    )
}

export default SalesbyCountry