import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import Basic from './Basic'
import Datetime from './Datetime'
import ImagesChart from './ImageChart'

const ScatterChart = () => {
    document.title = "Apex Scatter Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Scatter Charts" />
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Basic Scatter Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <Basic dataColors='["--tb-primary", "--tb-success", "--tb-warning"]' />
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Scatter - Datetime Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <Datetime dataColors='["--tb-primary", "--tb-success", "--tb-warning", "--tb-warning", "--tb-info"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Scatter Images Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <ImagesChart dataColors='["--tb-primary", "--tb-danger"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    )
}

export default ScatterChart