import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import BasicTreemap from './BasicTreemap'
import MultiTreemap from './MultiTreemap'
import DiffColorTreemap from './DiffColorTreemap'
import ColorRangeTreemap from './ColorRangeTreemap'

const TreemapChart = () => {
    document.title = "Apex Treemap Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
                <Container fluid>
                    <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Treemap Charts" />
                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Basic Treemap Charts</h4>
                            </Card.Header>

                            <Card.Body>
                                <BasicTreemap dataColors='["--tb-success"]' />
                            </Card.Body>
                        </Card>
                    </Col>


                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Multi-Dimensional Treemap Chart</h4>
                            </Card.Header>

                            <Card.Body>
                                <MultiTreemap dataColors='["--tb-primary","--tb-success"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Distributed Treemap Chart (Different Color for  each Cell)</h4>
                            </Card.Header>

                            <Card.Body>
                                <DiffColorTreemap dataColors='["--tb-primary", "--tb-secondary", "--tb-success", "--tb-info","--tb-warning", "--tb-danger"]' />
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Treemap Chart with Color Ranges</h4>
                            </Card.Header>
                            <Card.Body>
                                <ColorRangeTreemap dataColors='["--tb-info","--tb-danger"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    )
}

export default TreemapChart