import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import Line from './Line'
import YAxis from './YAxis'
import Area from './Area'
import LineColumnArea from './LineColumnArea'

const MixedChart = () => {
    document.title = "Apex Mixed Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Mixed Charts" />
                <Row>
                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Line & Column Charts</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Line dataColors='["--tb-primary", "--tb-success"]'/>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Multiple Y-Axis Charts</h4>
                                </Card.Header>
                                <Card.Body>
                                    <YAxis dataColors='["--tb-primary", "--tb-info", "--tb-success"]'/>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <Row>
                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Line & Area Charts</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Area dataColors='["--tb-primary", "--tb-success"]'/>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Line, Column & Area Charts</h4>
                                </Card.Header>
                                <Card.Body>
                                    <LineColumnArea dataColors='["--tb-primary", "--tb-success", "--tb-danger"]'/>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
            </Container>
        </React.Fragment>
    )
}

export default MixedChart