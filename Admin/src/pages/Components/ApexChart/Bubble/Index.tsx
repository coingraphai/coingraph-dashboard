import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import Simple from './Simple'
import ThreeDBubble from './ThreeDBubble'

const BubbleChart = () => {
    document.title = "Apex Bubble Charts | Judia - Admin & Dashboard Template"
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
                                <Simple dataColors='["--tb-primary", "--tb-info", "--tb-warning", "--tb-success"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col xl={6}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Boxplot with Scatter Chart</h4>
                            </Card.Header>
                            <Card.Body>
                                <ThreeDBubble dataColors='["--tb-primary", "--tb-success", "--tb-warning", "--tb-danger"]' />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    )
}

export default BubbleChart