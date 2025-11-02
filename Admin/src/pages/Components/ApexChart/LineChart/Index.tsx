import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import BasicLineChart from './BasicLineChart'
import ZoomableTimeseries from './ZoomableTimeseries'
import DashedLine from './DashedLine'
import LinewithAnnotations from './LineWithAnnotations'
import BrushChart from './BrushChart'
import SteplineChart from './SteplineChart'
import GradientCharts from './GradientCharts'
import MissingData from './MissingData'
import ChartSyncingLine from './ChartSyncingLine'
import ChartSyncingLine2 from './ChartSyncingLine2'
import ChartSyncingArea from './ChartSyncingArea'

const Linechart = () => {
    document.title = "Apex Line Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Line Charts" />
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Basic Line Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <div>
                                    <BasicLineChart dataColors='["--tb-primary"]' />
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Zoomable Timeseries</h4>
                            </Card.Header>
                            <Card.Body>
                                <ZoomableTimeseries dataColors='["--tb-secondary"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row>
                    {/* <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Line with Data Labels</h4>
                            </Card.Header>
                            <Card.Body>
                                <LinewithDataLabels dataColors='["--tb-primary", "--tb-success"]' />
                            </Card.Body>
                        </Card>
                    </Col> */}
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Missing Data/ Null Value Charts</h4>
                            </Card.Header>
                            <Card.Body>
                                <MissingData dataColors='["--tb-primary", "--tb-danger", "--tb-success"]' />
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Dashed Line</h4>
                            </Card.Header>
                            <Card.Body>
                                <DashedLine dataColors='["--tb-primary", "--tb-danger", "--tb-success"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Line with Annotations</h4>
                            </Card.Header>
                            <Card.Body>
                                <LinewithAnnotations dataColors='["--tb-primary"]' />
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Brush Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <div>
                                    <BrushChart dataColors='["--tb-danger"]' />
                                </div>
                                <div>
                                    <BrushChart dataColors='["--tb-info"]' />
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Stepline Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <SteplineChart dataColors='["--tb-success"]' />
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Gradient Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <div>
                                    <GradientCharts dataColors='["--tb-success"]' />
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row>
                    
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Syncing Charts</h4>
                            </Card.Header>
                            <Card.Body>
                                <div>
                                    <ChartSyncingLine dataColors='["--tb-primary"]' className="apex-charts" dir="ltr" />
                                    <ChartSyncingLine2 dataColors='["--tb-warning"]' className="apex-charts" dir="ltr" />
                                    <ChartSyncingArea dataColors='["--tb-success"]' className="apex-charts" dir="ltr" />
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    )
}

export default Linechart