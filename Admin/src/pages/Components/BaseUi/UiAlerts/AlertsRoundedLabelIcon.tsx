import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { RoundedLabelIconAlertsExample } from "../UiAlerts/AlertsCode";

const AlertsRoundedLabelIcon = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Rounded Label Icon Alerts"
                                description="Use the <code>alert-label-icon rounded-label</code> class to set an alert with a rounded label icon."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            <h6>Primary Alert</h6>
                                            <Alert variant="primary" className="alert-label-icon rounded-label" role="alert" dismissible>
                                                <i className="ri-user-smile-line label-icon"></i><strong>Primary</strong> - Rounded label alert
                                            </Alert>

                                            <h6>Secondary Alert</h6>
                                            <Alert variant="secondary" className="alert-label-icon rounded-label" role="alert" dismissible>
                                                <i className="ri-check-double-line label-icon"></i><strong>Secondary</strong>- Rounded label alert
                                            </Alert>

                                            <h6>Success Alert</h6>
                                            <Alert variant="success" className="alert-label-icon  -label" role="alert" dismissible>
                                                <i className="ri-notification-off-line label-icon"></i><strong>Success</strong>- Rounded label alert
                                            </Alert>

                                            <h6>Danger Alert</h6>
                                            <Alert variant="danger" className="alert-label-icon rounded-label mb-xl-0" role="alert" dismissible>
                                                <i className="ri-error-warning-line label-icon"></i><strong>Danger</strong>- Rounded label alert
                                            </Alert>
                                        </Col>

                                        <Col xl={6}>
                                            <h6>Warning Alert</h6>
                                            <Alert variant="warning" className="alert-label-icon rounded-label" role="alert" dismissible>
                                                <i className="ri-alert-line label-icon"></i><strong>Warning</strong> - Rounded label alert
                                            </Alert>

                                            <h6>Info Alert</h6>
                                            <Alert variant="info" className="alert-label-icon rounded-label" role="alert" dismissible>
                                                <i className="ri-airplay-line label-icon"></i><strong>Info</strong> - Rounded label alert
                                            </Alert>

                                            <h6>Light Alert</h6>
                                            <Alert variant="light" className="alert-label-icon rounded-label" role="alert" dismissible>
                                                <i className="ri-mail-line label-icon"></i><strong>Light</strong> - Rounded label alert
                                            </Alert>

                                            <h6>Dark Alert</h6>
                                            <Alert variant="dark" className="alert-label-icon rounded-label mb-0" role="alert" dismissible>
                                                <i className="ri-refresh-line label-icon"></i><strong>Dark</strong> - Rounded label alert
                                            </Alert>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<RoundedLabelIconAlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AlertsRoundedLabelIcon;