import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { BasicrangeChart } from './BasicRangeAreaChart'
import ScatterRangeArea from './ScatterRangeArea'

const RangeAreaChart = () => {
    document.title = "Apex Range Area Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Range Area" />
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Basic Range Area Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <BasicrangeChart dataColors='["--tb-primary"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Scatter - Datetime Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <ScatterRangeArea dataColors='["--tb-primary", "--tb-secondary"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                    </Row>
            </Container>
        </React.Fragment>
    )
}

export default RangeAreaChart