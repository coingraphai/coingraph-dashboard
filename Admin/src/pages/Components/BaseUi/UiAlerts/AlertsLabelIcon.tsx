import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { LabelIconAlertsExample } from "../UiAlerts/AlertsCode";

const AlertsLabelIcon = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Label Icon Alerts"
                                description="Use the <code>alert-label-icon</code> class to set an alert with a label icon."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            <h6>Primary Alert</h6>
                                            <Alert variant="primary" className="text-white bg-primary alert-label-icon" role="alert" closeVariant="white" dismissible>
                                                <i className="ri-user-smile-line label-icon"></i><strong>Primary</strong> - Label icon alert
                                            </Alert>

                                            <h6>Secondary Alert</h6>
                                            <Alert variant="secondary" className="text-white bg-secondary alert-label-icon" role="alert" closeVariant="white" dismissible>
                                                <i className="ri-check-double-line label-icon"></i><strong>Secondary</strong> - Label icon alert
                                            </Alert>

                                            <h6>Success Alert</h6>
                                            <Alert variant="success" className="text-white bg-success alert-label-icon" role="alert" closeVariant="white" dismissible>
                                                <i className="ri-notification-off-line label-icon"></i><strong>Success</strong> - Label icon alert
                                            </Alert>

                                            <h6>Danger Alert</h6>
                                            <Alert variant="danger" className="text-white bg-danger alert-label-icon mb-xl-0" role="alert" closeVariant="white" dismissible>
                                                <i className="ri-error-warning-line label-icon"></i><strong>Danger</strong> - Label icon alert
                                            </Alert>
                                        </Col>

                                        <Col xl={6}>
                                            <h6>Warning Alert</h6>
                                            <Alert variant="warning" className="text-white bg-warning alert-label-icon" role="alert" closeVariant="white" dismissible>
                                                <i className="ri-alert-line label-icon"></i><strong>Warning</strong> - Label icon alert
                                            </Alert>

                                            <h6>Info Alert</h6>
                                            <Alert variant="info" className="text-white bg-info alert-label-icon" role="alert" closeVariant="white" dismissible>
                                                <i className="ri-airplay-line label-icon"></i><strong>Info</strong> - Label icon alert
                                            </Alert>

                                            <h6>Light Alert</h6>
                                            <Alert variant="light" className="text-body bg-light alert-label-icon" role="alert" closeVariant="white" dismissible>
                                                <i className="ri-mail-line label-icon"></i><strong>Light</strong> - Label icon alert
                                            </Alert>

                                            <h6>Dark Alert</h6>
                                            <Alert variant="dark" className="text-white bg-dark alert-label-icon mb-0" role="alert" closeVariant="white" dismissible>
                                                <i className="ri-refresh-line label-icon"></i><strong>Dark</strong> - Label icon alert
                                            </Alert>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<LabelIconAlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AlertsLabelIcon;