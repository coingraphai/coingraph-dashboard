import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { LabelIconArrowAlertsExample } from "../UiAlerts/AlertsCode";

const AlertsLabelIconArrow = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Label Icon Arrow Alerts"
                                description="Use the <code>alert-label-icon label-arrow</code> class to show an alert with label icon and arrow."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            <h6>Primary Alert</h6>
                                            <Alert variant="primary" className="alert-label-icon label-arrow" dismissible role="alert">
                                                <i className="ri-user-smile-line label-icon"></i><strong>Primary</strong> - Label icon arrow alert
                                            </Alert>

                                            <h6>Secondary Alert</h6>
                                            <Alert variant="secondary" className="alert-label-icon label-arrow" role="alert" dismissible>
                                                <i className="ri-check-double-line label-icon"></i><strong>Secondary</strong> - Label icon arrow alert
                                            </Alert>

                                            <h6>Success Alert</h6>
                                            <Alert variant="success" className="alert-label-icon label-arrow" role="alert" dismissible>
                                                <i className="ri-notification-off-line label-icon"></i><strong>Success</strong> - Label icon arrow alert
                                            </Alert>

                                            <h6>Danger Alert</h6>
                                            <Alert variant="danger" className="alert-label-icon label-arrow mb-xl-0" role="alert" dismissible>
                                                <i className="ri-error-warning-line label-icon"></i><strong>Danger</strong> - Label icon arrow alert
                                            </Alert>
                                        </Col>

                                        <Col xl={6}>
                                            <h6>Warning Alert</h6>
                                            <Alert variant="warning" className="alert-label-icon label-arrow" role="alert" dismissible>
                                                <i className="ri-alert-line label-icon"></i><strong>Warning</strong> - Label icon arrow alert
                                            </Alert>

                                            <h6>Info Alert</h6>
                                            <Alert variant="info" className="alert-label-icon label-arrow" role="alert" dismissible>
                                                <i className="ri-airplay-line label-icon"></i><strong>Info</strong> - Label icon arrow alert
                                            </Alert>

                                            <h6>Light Alert</h6>
                                            <Alert variant="light" className="alert-label-icon label-arrow" role="alert" dismissible>
                                                <i className="ri-mail-line label-icon"></i><strong>Light</strong> - Label icon arrow alert
                                            </Alert>

                                            <h6>Dark Alert</h6>
                                            <Alert variant="dark" className="alert-label-icon label-arrow mb-0" role="alert" dismissible>
                                                <i className="ri-refresh-line label-icon"></i><strong>Dark</strong> - Label icon arrow alert
                                            </Alert>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<LabelIconArrowAlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );

}

export default AlertsLabelIconArrow;