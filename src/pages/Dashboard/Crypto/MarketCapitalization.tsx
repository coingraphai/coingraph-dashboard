import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { MarketCapitalizationChart } from './Charts'
import AllocationOverview from './AllocationOverview'

const MarketCapitalization = () => {
    return (
        <React.Fragment>

            <Col lg={6}>
                <Row>
                    <Col md={6}>
                        <Card>
                            <Card.Header>
                                <h6 className="card-title mb-0">Market Capitalization</h6>
                            </Card.Header>
                            <Card.Body>
                                <MarketCapitalizationChart dataColors='["--tb-primary", "--tb-success", "--tb-warning","--tb-secondary", "--tb-danger"]'></MarketCapitalizationChart>
                                <div className="vstack gap-2 mt-3">
                                    <div className="d-flex align-items-center">
                                        <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-primary align-middle me-2"></i> Giant</p>
                                        <div>
                                            <span className="text-muted fw-medium fs-sm">17.2%</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-success align-middle me-2"></i> Large</p>
                                        <div>
                                            <span className="text-muted fw-medium fs-sm">23.2%</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2"></i> Mid</p>
                                        <div>
                                            <span className="text-muted fw-medium fs-sm">28.9%</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-secondary align-middle me-2"></i> Small</p>
                                        <div>
                                            <span className="text-muted fw-medium fs-sm">21.6%</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2"></i> Micro</p>
                                        <div>
                                            <span className="text-muted fw-medium fs-sm">8.9%</span>
                                        </div>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <AllocationOverview/>
                </Row>
            </Col>
        </React.Fragment>
    )
}

export default MarketCapitalization