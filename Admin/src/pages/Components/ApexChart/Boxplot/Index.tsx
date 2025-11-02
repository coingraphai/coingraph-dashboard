import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import Basic from './Basic'
import Scatter from './Scatter'
import Horizontal from './Horizontal'

const BoxPlot = () => {
    document.title = "Apex Boxplot Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Boxplot Charts" />
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Basic Box Chart</h4>
                            </Card.Header>

                            <Card.Body>
                                <Basic dataColors='["--tb-primary", "--tb-info"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Boxplot with Scatter Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <Scatter dataColors='["--tb-danger", "--tb-info", "--tb-danger", "--tb-primary"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <Row>
                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Horizontal BoxPlot</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Horizontal dataColors='["--tb-light", "--tb-secondary-bg"]' />
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
            </Container>
        </React.Fragment>
    )
}

export default BoxPlot