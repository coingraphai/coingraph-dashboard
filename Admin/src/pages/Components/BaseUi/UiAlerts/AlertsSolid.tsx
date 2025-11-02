import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { SolidAlertsExample } from "../UiAlerts/AlertsCode";

const AlertsSolid = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Solid Alerts"
                                description="Use the <code>border-*</code>, <code>bg-*</code>, <code>text-white</code> class to set an alert with solid style."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            <h6>Primary Solid Alert</h6>
                                            <Alert variant="primary" className="border-primary bg-primary text-white" role="alert">
                                                <strong>Hi!</strong> - Solid <b>primary alert</b> example
                                            </Alert>

                                            <h6>Secondary Solid Alert</h6>
                                            <Alert variant="secondary" className="border-secondary bg-secondary text-white" role="alert">
                                                <strong>How are you!</strong> - Solid <b>secondary alert</b> example
                                            </Alert>

                                            <h6>Success Solid Alert</h6>
                                            <Alert variant="success" className="border-success bg-success text-white" role="alert">
                                                <strong>Yey! Everything worked! </strong> - Solid <b>success alert</b> example
                                            </Alert>

                                            <h6>Danger Solid Alert</h6>
                                            <Alert variant="danger" className="border-danger bg-danger text-white mb-xl-0" role="alert">
                                                <strong>Something is very wrong!</strong> - Solid <b>danger alert</b> example
                                            </Alert>
                                        </Col>

                                        <Col xl={6}>
                                            <h6>Warning Solid Alert</h6>
                                            <Alert variant="warning" className="border-warning bg-warning text-white" role="alert">
                                                <strong>Uh oh, something went wrong!</strong> - Solid <b>warning alert</b> example
                                            </Alert>

                                            <h6>Info Solid Alert</h6>
                                            <Alert variant="info" className="border-info bg-info text-white" role="alert">
                                                <strong>Don't forget' it !</strong> - Solid <b>info alert</b> example
                                            </Alert>


                                            <h6>Light Solid Alert</h6>
                                            <Alert variant="light" className="border-light bg-light text-body" role="alert">
                                                <strong>Mind Your Step!</strong> - Solid <b>secondary alert</b> example
                                            </Alert>

                                            <h6>Dark Solid Alert</h6>
                                            <Alert variant="dark" className="border-dark bg-dark text-white mb-0" role="alert">
                                                <strong>Did you know?</strong> - Solid <b>dark alert</b> example
                                            </Alert>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SolidAlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AlertsSolid;