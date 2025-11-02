import React from 'react'
import { Card, Col } from 'react-bootstrap'
import { AllocationOverviewChart } from './Charts'

const AllocationOverview = () => {
    return (
        <React.Fragment>
            <Col md={6}>
                <Card>
                    <Card.Header>
                        <h6 className="card-title mb-0">Allocation Overview</h6>
                    </Card.Header>
                    <Card.Body>
                        <AllocationOverviewChart dataColors='["--tb-secondary", "--tb-primary", "--tb-danger","--tb-info", "--tb-warning"]'></AllocationOverviewChart>
                        <div className="vstack gap-2 mt-3">
                            <div className="d-flex align-items-center">
                                <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-secondary align-middle me-2"></i> Cash</p>
                                <div>
                                    <span className="text-muted fw-medium fs-sm">18.7%</span>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-primary align-middle me-2"></i> Fixed Income</p>
                                <div>
                                    <span className="text-muted fw-medium fs-sm">21.0%</span>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2"></i> Equities</p>
                                <div>
                                    <span className="text-muted fw-medium fs-sm">17.3%</span>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-info align-middle me-2"></i> FX</p>
                                <div>
                                    <span className="text-muted fw-medium fs-sm">20.3%</span>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <p className="fw-medium mb-0 flex-grow-1"><i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2"></i> Alternative</p>
                                <div>
                                    <span className="text-muted fw-medium fs-sm">22.7%</span>
                                </div>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </Col>

        </React.Fragment>
    )
}

export default AllocationOverview