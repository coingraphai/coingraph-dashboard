import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { OutlineAlertsExample } from "../UiAlerts/AlertsCode";

const AlertsOutline = () => {

    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Outline Alerts"
                                description="Use the <code>bg-body-secondary</code> class to set an alert with outline."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            <h6>Primary Outline Alert</h6>
                                            <Alert variant="primary" className="bg-body-secondary" role="alert" dismissible>
                                                <strong> Hi! </strong> - Outline <b>primary alert</b> example
                                            </Alert>

                                            <h6>Secondary Outline Alert</h6>
                                            <Alert variant="secondary"  className="bg-body-secondary" role="alert" dismissible>
                                                <strong> How are you! </strong> - Outline <b>secondary alert</b> example
                                            </Alert>

                                            <h6>Success Outline Alert</h6>
                                            <Alert variant="success" className="bg-body-secondary" role="alert" dismissible>
                                                <strong> Yey! Everything worked! </strong> - Outline <b>success alert</b> example
                                            </Alert>

                                            <h6>Danger Outline Alert</h6>
                                            <Alert variant="danger" className="bg-body-secondary mb-xl-0" role="alert" dismissible>
                                                <strong> Something is very wrong! </strong> - Outline <b>danger alert</b> example
                                            </Alert>
                                        </Col>

                                        <Col xl={6}>
                                            <h6>Warning Outline Alert</h6>
                                            <Alert variant="warning" className="bg-body-secondary" role="alert" dismissible>
                                                <strong> Uh oh, something went wrong! </strong> - Outline <b>warning alert</b> example
                                            </Alert>

                                            <h6>Info Outline Alert</h6>
                                            <Alert variant="info" className="bg-body-secondary" role="alert" dismissible>
                                                <strong>Don't forget' it !</strong> - Outline <b>info alert</b> example
                                            </Alert>

                                            <h6>Dark Alert</h6>
                                            <Alert variant="dark" className="text-body bg-body-secondary mb-0" role="alert" dismissible>
                                                <strong>Did you know?</strong> - Outline <b>dark alert</b> example
                                            </Alert>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<OutlineAlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>

        </React.Fragment>
    );
}

export default AlertsOutline;