import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import Basic from './Basic'
import DifferentColor from './DifferentColor'
import MultiSeries from './MultiSeries'
import Advanced from './Advanced'
import MultipleSeries from './MultipleSeries'
import Dumbbell from './Dumbbell'

const TimelineChart = () => {
    document.title = "Apex Timeline Charts | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Apexcharts" title="Timeline Charts" />
                <Row>
                <Col xl={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Basic TimeLine Charts</h4>
                        </Card.Header>
                        <Card.Body>
                            <Basic dataColors='["--tb-primary"]' />
                        </Card.Body>
                    </Card>
                </Col>

                <Col xl={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Different Color For Each Bar</h4>
                        </Card.Header>
                        <Card.Body>
                            <DifferentColor dataColors='["--tb-primary", "--tb-danger", "--tb-success", "--tb-warning", "--tb-info"]' />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col xl={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Multi Series Timeline</h4>
                        </Card.Header>
                        <Card.Body>
                            <MultiSeries dataColors='["--tb-primary","--tb-success"]' />
                        </Card.Body>
                    </Card>
                </Col>

                <Col xl={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Advanced Timeline (Multiple Range)</h4>
                        </Card.Header>
                        <Card.Body>
                            <Advanced dataColors='["--tb-primary", "--tb-success", "--tb-warning"]' />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row>
                <Col xl={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Multiple series � Group rows</h4>
                        </Card.Header>

                        <Card.Body>
                            <MultipleSeries dataColors='["--tb-primary", "--tb-success", "--tb-warning", "--tb-danger", "--tb-info","--tb-gray","--tb-pink","--tb-purple","--tb-secondary", "--tb-dark"]' />
                        </Card.Body>
                    </Card>
                </Col>
                <Col xl={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Dumbbell Chart (Horizontal)</h4>
                        </Card.Header>

                        <Card.Body> 
                            <Dumbbell dataColors='["--tb-primary", "--tb-secondary"]' />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            </Container>
        </React.Fragment>
    )
}

export default TimelineChart