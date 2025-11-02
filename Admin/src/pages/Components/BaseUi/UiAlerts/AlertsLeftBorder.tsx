import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { OutlineAlertsExample } from "../UiAlerts/AlertsCode";

const AlertsLeftBorder = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Left Border Alerts"
                                description="Use the <code>alert-border-left </code> class to set an alert with the left border & outline."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            <h6>Primary Alert</h6>
                                            <Alert variant="primary" className="alert-border-left" role="alert" dismissible>
                                                <i className="ri-user-smile-line me-3 align-middle fs-lg"></i>
                                                <strong> Primary </strong>- Left border alert
                                            </Alert>

                                            <h6>Secondary Alert</h6>
                                            <Alert variant="secondary" className="alert-border-left" role="alert" dismissible>
                                                <i className="ri-check-double-line me-3 align-middle fs-lg"></i><strong>Secondary</strong> - Left border alert
                                            </Alert>

                                            <h6>Success Alert</h6>
                                            <Alert variant="success" className="alert-border-left" role="alert" dismissible>
                                                <i className="ri-notification-off-line me-3 align-middle fs-lg"></i><strong>Success</strong> - Left border alert
                                            </Alert>

                                            <h6>Danger Alert</h6>
                                            <Alert variant="danger" className="alert-border-left mb-xl-0" role="alert" dismissible>
                                                <i className="ri-error-warning-line me-3 align-middle fs-lg"></i><strong>Danger</strong> - Left border alert
                                            </Alert>
                                        </Col>

                                        <Col xl={6}>
                                            <h6>Warning Alert</h6>
                                            <Alert variant="warning" className="alert-border-left" role="alert" dismissible>
                                                <i className="ri-alert-line me-3 align-middle fs-lg"></i><strong>Warning</strong> - Left border alert
                                            </Alert>

                                            <h6>Info Alert</h6>
                                            <Alert variant="info" className="alert-border-left" role="alert" dismissible>
                                                <i className="ri-airplay-line me-3 align-middle fs-lg"></i><strong>Info</strong> - Left border alert
                                            </Alert>

                                            <h6>Light Alert</h6>
                                            <Alert variant="light" className="alert-border-left" role="alert" dismissible>
                                                <i className="ri-mail-line me-3 align-middle fs-lg"></i><strong>Light</strong> - Left border alert
                                            </Alert>

                                            <h6>Dark Alert</h6>
                                            <Alert variant="dark" className="text-body alert-border-left mb-0" role="alert" dismissible>
                                                <i className="ri-refresh-line me-3 align-middle fs-lg"></i><strong>Dark</strong> - Left border alert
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

export default AlertsLeftBorder;