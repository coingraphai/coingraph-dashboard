import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import Basic from './Basic'
import ComboCandlestick from './ComboCandlestick'
import Category from './Category'
import CandlestickLine from './CandlestickLine'

const Candlestick = () => {
    document.title = "Apex Candlestick Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Candlestick Charts" />
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Basic Candlestick Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <Basic dataColors='["--tb-success", "--tb-danger"]' />
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Candlestick Synced with Brush Chart (Combo)</h4>
                            </Card.Header>
                            <Card.Body>
                                <div>
                                    <div id="combo_candlestick">
                                        <ComboCandlestick dataColors='["--tb-info", "--tb-danger"]' />
                                    </div>
                                    <div id="combo_candlestick_chart">
                                        {/* <ComboCandlestick1 /> */}
                                        <ComboCandlestick dataColors='["#f1734f", "#f7cc53"]' />
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Category X-Axis</h4>
                            </Card.Header>
                            <Card.Body>
                                <Category dataColors='["--tb-success", "--tb-danger"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Candlestick with line</h4>
                            </Card.Header>

                            <Card.Body>
                                <CandlestickLine dataColors='["--tb-success", "--tb-danger", "--tb-info", "--tb-warning"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    )
}

export default Candlestick