import React from 'react'
import { Card, Col, Dropdown, Row } from 'react-bootstrap'
import { RealtimeSale, SalesReportColors, SyncStatusBreakdownColors } from './WidgetCharts'
import CountUp from 'react-countup'
import CustomDropdownToggle from 'Common/CustomDropdownToggle'

const Chartandmap1 = () => {
    return (
        <React.Fragment>
            <Row>

                {/* Real Time */}
                <Col xxl={4} lg={6}>
                    <Card>
                        <Card.Header className='d-flex'>
                            <h4 className="card-title mb-0 flex-grow-1">Real Time Sales</h4>

                            <Dropdown className="float-end">
                                <Dropdown.Toggle variant="a" id="cardDropdown" className='arrow-none' as={CustomDropdownToggle}>
                                    <i className="bi bi-three-dots-vertical text-muted"></i>
                                </Dropdown.Toggle>
                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#">Today</Dropdown.Item>
                                    <Dropdown.Item href="#">Last Week</Dropdown.Item>
                                    <Dropdown.Item href="#">Last Month</Dropdown.Item>
                                    <Dropdown.Item href="#">Current Year</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>

                        </Card.Header>

                        <Card.Body>
                            <Row className='mb-3'>
                                <Col lg={6}>
                                    <h5>$10,872.32</h5>
                                    <p className="text-muted fs-sm mb-0"><i className="bi bi-circle-fill fs-3xs align-middle me-1 text-info"></i> Avg. Sales Per day</p>
                                </Col>
                                <Col lg={6}>
                                    <h5>$2,493.84</h5>
                                    <p className="text-muted fs-sm mb-0"><i className="bi bi-circle-fill fs-3xs align-middle me-1 text-primary"></i> Avg. Sales Per day</p>
                                </Col>
                                {/* Chart */}

                                <RealtimeSale dataColors='["--tb-info", "--tb-primary"]' className="p-0" />
                            </Row>
                        </Card.Body>

                    </Card>
                </Col>

                {/* Sales Report */}

                <Col xxl={4} lg={6}>
                    <Card>
                        <Card.Header className="d-flex align-items-center">
                            <h5 className="card-title mb-0 flex-grow-1">Sales Report</h5>
                            <div className="flex-shrink-0">
                                <button type="button" className="btn btn-subtle-info btn-sm"><i className="bi bi-file-earmark-text me-1 align-baseline"></i> Generate Reports</button>
                            </div>
                        </Card.Header>
                        <Card.Body className="pb-0">
                            <h4>$<span className="counter-value" data-target="452.32"></span><CountUp className="counter-value" start={0} end={452.32} decimal='.' decimals={2}></CountUp>M <span className="text-success fw-normal fs-sm"><i className="bi bi-arrow-up"></i> +23.57%</span></h4>
                            <p className="text-muted mb-0">($215.32 Avg. revenue monthly)</p>
                        </Card.Body>
                        <Card.Body className="pt-0 pb-2 ps-0 mt-2 mt-lg-n3">
                            <SalesReportColors dataColors='["--tb-primary", "--tb-secondary"]' />
                        </Card.Body>
                    </Card>
                </Col>

                {/* SyncStatus */}
                <Col xxl={4} lg={6}>
                    <Card>
                        <Card.Header className="align-items-center d-flex">
                            <h5 className="card-title mb-0 flex-grow-1">Sync Status Breakdown</h5>
                            <Dropdown className="card-header-dropdown flex-shrink-0">
                                <Dropdown.Toggle variant="a" id="monthDropdown" className='arrow-none'>
                                    <span className="text-muted">This Month<i className="bi bi-chevron-down ms-1"></i></span>
                                </Dropdown.Toggle>
                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#">This Month</Dropdown.Item>
                                    <Dropdown.Item href="#">Last Month</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Card.Header>
                        <div className="card-body pt-0">
                            <SyncStatusBreakdownColors dataColors='["--tb-primary", "--tb-primary-rgb, 0.85", "--tb-primary-rgb, 0.60", "--tb-primary-rgb, 0.50", "--tb-info"]' />
                        </div>
                    </Card>
                </Col>

            </Row>
        </React.Fragment>
    )
}

export default Chartandmap1