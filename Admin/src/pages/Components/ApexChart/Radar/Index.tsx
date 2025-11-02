import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import SimpleRadar from './SimpleRadar'
import MultipleRadar from './MultipleRadar'
import PolygonRadar from './PolygonRadar'

const RadarChart = () => {
    document.title = "Apex Radar Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Radar Charts" />
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Basic Radar Chart</h4>
                            </Card.Header>

                            <Card.Body>
                                <SimpleRadar dataColors='["--tb-success"]'/>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Radar Chart - Multiple series</h4>
                            </Card.Header>
                            <Card.Body>
                                <MultipleRadar dataColors='["--tb-danger", "--tb-success", "--tb-primary"]'/>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Radar Chart - Polygon Fill</h4>
                            </Card.Header>
                            <Card.Body>
                                <PolygonRadar dataColors='["--tb-info"]'/>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    )
}

export default RadarChart