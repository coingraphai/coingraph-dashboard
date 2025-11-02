import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import CountUp from 'react-countup'
import Flatpickr from "react-flatpickr";
import { OverviewChart } from './Charts';

const PerformanceOverview = () => {
    return (
        <React.Fragment>
            
            <Col xl={9}>
                <Card>
                    <Card.Header className=" d-flex align-items-center flex-wrap gap-3">
                        <h5 className="card-title mb-0 flex-grow-1">Performance Overview</h5>
                        <div className="flex-shrink-0">
                        <Flatpickr
                            value={[new Date('2023-06-14'), new Date('2023-06-16')]} // Set the default selected dates as an array of strings
                            options={{
                                mode: 'range', // Set the mode to 'range' for selecting a date range
                                dateFormat: 'd M, Y', // Set the date format to display as "14 Jun 2022"
                            }}
                            className="form-control form-control-sm"
                            />
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <OverviewChart dataColors='["--tb-primary", "--tb-light"]'/>
                        <Row className=" mt-3 g-3">
                            <Col md={4} sm={6}>
                                <div className="d-flex gap-2 align-items-center border-end-sm">
                                    <div className="avatar-sm flex-shrink-0">
                                        <div className="avatar-title rounded bg-light bg-opacity-50 text-secondary fs-2xl">
                                            <i className="bi bi-megaphone"></i>
                                        </div>
                                    </div>
                                    <div className="flex-grow-1">
                                        <h5 className="fs-lg"><CountUp className="counter-value" start={0} end={7490}></CountUp> <span className="fs-xs text-success ms-1"><i className="ph ph-trend-up align-middle me-1"></i> 11.78%</span></h5>
                                        <p className="text-muted mb-0">Social Media</p>
                                    </div>
                                </div>
                            </Col>
                            <Col md={4} sm={6}>
                                <div className="d-flex gap-2 align-items-center border-end-sm">
                                    <div className="avatar-sm flex-shrink-0">
                                        <div className="avatar-title rounded bg-light bg-opacity-50 text-info fs-2xl">
                                            <i className="bi bi-globe"></i>
                                        </div>
                                    </div>
                                    <div className="flex-grow-1">
                                        <h5 className="fs-lg"><CountUp className="counter-value" start={0} end={6583}></CountUp> <span className="fs-xs text-success ms-1"><i className="ph ph-trend-up align-middle me-1"></i> 07.25%</span></h5>
                                        <p className="text-muted mb-0">Website</p>
                                    </div>
                                </div>
                            </Col>
                            <Col md={4} sm={6}>
                                <div className="d-flex gap-2 align-items-center">
                                    <div className="avatar-sm flex-shrink-0">
                                        <div className="avatar-title rounded bg-light bg-opacity-50 text-body fs-2xl">
                                            <i className="bi bi-clock-history"></i>
                                        </div>
                                    </div>
                                    <div className="flex-grow-1">
                                        <h5 className="fs-lg"><CountUp className="counter-value" start={0} end={14652}></CountUp> <span className="fs-xs text-danger ms-1"><i className="ph ph-trend-down align-middle me-1"></i> 02.31%</span></h5>
                                        <p className="text-muted mb-0">Avg. Session Duration</p>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>
            </Col>
           
        </React.Fragment>
    )
}

export default PerformanceOverview