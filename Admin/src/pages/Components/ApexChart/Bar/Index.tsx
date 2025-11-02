import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import Basicchart from './Basic'
import CustomDataLabel from './CustomDataLabel'
import Stacked from './Stacked'
import Stacked2 from './Stacked2'
import Negative from './Negative'
import Markers from './Markers'
import Reversed from './Reversed'
import Patterned from './Patterned'
import Groupes from './Groupes'
import BarwithImages from './BarWithImages'

const BarChart = () => {
    document.title = "Apex Bar Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Bar Charts" />
                <Row>
                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Basic Bar Chart</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Basicchart dataColors='["--tb-success"]'/>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Custom DataLabels Bar</h4>
                                </Card.Header>
                                <Card.Body>
                                    <CustomDataLabel dataColors='["--tb-primary", "--tb-secondary", "--tb-success", "--tb-info", "--tb-warning", "--tb-danger", "--tb-dark", "--tb-primary", "--tb-success", "--tb-secondary"]'/>
                                </Card.Body>
                            </Card>
                        </Col>
                        </Row>
                        <Row>
                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Stacked Bar Chart</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Stacked dataColors='["--tb-primary", "--tb-success", "--tb-warning", "--tb-danger", "--tb-info"]'/>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Stacked Bars 100</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Stacked2 dataColors='["--tb-primary", "--tb-success", "--tb-warning", "--tb-danger", "--tb-info"]'/>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                    <Row>
                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Bar with Negative Values</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Negative dataColors='["--tb-primary", "--tb-success"]'/>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Bar with Markers</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Markers dataColors='["--tb-success", "--tb-primary"]'/>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                    <Row>
                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Reversed Bar Chart</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Reversed dataColors='["--tb-info"]'/>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Patterned Chart</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Patterned dataColors='["--tb-primary", "--tb-success", "--tb-warning", "--tb-danger"]'/>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                    <Row>
                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Grouped Bar Chart</h4>
                                </Card.Header>
                                <Card.Body>
                                    <Groupes dataColors='["--tb-primary", "--tb-success"]'/>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col xl={6}>
                            <Card>
                                <Card.Header>
                                    <h4 className="card-title mb-0">Bar with Images</h4>
                                </Card.Header>
                                <Card.Body>
                                    <BarwithImages />
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
            </Container>
        </React.Fragment>
    )
}

export default BarChart