import React from 'react'
import { Card, Col } from 'react-bootstrap'
import { SalesReportChart, TeamReportChart } from './Charts'

const SalesReport = () => {
    return (
        <React.Fragment>
            <Col xl={5} lg={6}>
                <Card className="card-height-100">
                    <Card.Header className="d-flex align-items-center">
                        <h5 className="card-title mb-0 flex-grow-1">Sales Report</h5>
                        <div className="flex-shrink-0">
                            <button type="button" className="btn btn-subtle-info btn-sm"><i className="bi bi-file-earmark-text me-1 align-baseline"></i> Generate Reports</button>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <SalesReportChart dataColors='["--tb-primary", "--tb-danger"]' />
                    </Card.Body>
                </Card>
            </Col>
            <Col xl={3} lg={6}>
                <Card className="text-center">
                    <Card.Body>
                        <h5 className="card-title mb-2">Your team Performance this week</h5>
                        <TeamReportChart dataColors='["--tb-primary"]' />
                        <p className="text-muted mt-4">Your team performance is <b>8%</b> better than this week</p>
                        <button className="btn btn-info">View Details</button>
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default SalesReport