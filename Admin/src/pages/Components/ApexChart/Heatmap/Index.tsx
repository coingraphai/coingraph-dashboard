import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import BasicHeatmap from './BasicHeatmap'
import MultipleHeatmap from './MultipleHeatmap'
import ColorRange from './ColorRange'
import RangeWithoutShades from './RangeWithoutShades'

const HeatMap = () => {
    document.title = "Apex Heatmap Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Heatmap Charts" />
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Basic Heatmap Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <div className="live-preview">
                                    <BasicHeatmap dataColors='["--tb-success"]' />
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Heatmap - Multiple Series</h4>
                            </Card.Header>

                            <Card.Body>
                                <MultipleHeatmap dataColors='["--tb-primary", "--tb-secondary", "--tb-success", "--tb-info", "--tb-warning", "--tb-danger", "--tb-dark", "--tb-primary", "--tb-card-custom"]' />
                            </Card.Body>
                        </Card>
                    </Col>

                </Row>

                <Row>
                    <Col xl={6}>
                        <Card>
                            <div className="card-header">
                                <h4 className="card-title mb-0">Heatmap Color Range</h4>
                            </div>

                            <div className="card-body">
                                <ColorRange dataColors='["--tb-info", "--tb-success", "--tb-primary", "--tb-warning"]' />
                            </div>
                        </Card>
                    </Col>

                    <Col xl={6}>
                        <Card>
                            <div className="card-header">
                                <h4 className="card-title mb-0">Heatmap - Range Without Shades</h4>
                            </div>

                            <div className="card-body">
                                <RangeWithoutShades dataColors='["--tb-info", "--tb-primary"]' />
                            </div>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    )
}

export default HeatMap