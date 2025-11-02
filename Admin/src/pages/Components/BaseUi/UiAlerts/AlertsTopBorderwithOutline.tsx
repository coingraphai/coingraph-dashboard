import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { TopBorderwithOutlineAlertsExample } from "../UiAlerts/AlertsCode";

const AlertsTopBorderwithOutline = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Top Border with Outline Alerts"
                                description="Use the <code>alert-top-border</code> class to set an alert with the top border and outline."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            <h6>Primary Alert</h6>
                                            <Alert variant="primary" className="alert-top-border" role="alert" dismissible>
                                                <i className="me-3 align-middle fs-lg text-primary ri-user-smile-line label-icon"></i><strong>Primary</strong> - Top border alert
                                            </Alert>

                                            <h6>Secondary Alert</h6>
                                            <Alert variant="secondary" className="alert-top-border" role="alert" dismissible>
                                                <i className="me-3 align-middle fs-lg text-secondary ri-check-double-line label-icon"></i><strong>Secondary</strong> - Top border alert
                                            </Alert>

                                            <h6>Success Alert</h6>
                                            <Alert variant="success" className="alert-top-border" role="alert" dismissible>
                                                <i className="me-3 align-middle fs-lg text-success ri-notification-off-line label-icon"></i><strong>Success</strong> - Top border alert
                                            </Alert>

                                            <h6>Danger Alert</h6>
                                            <Alert variant="danger" className="alert-top-border mb-xl-0" role="alert" dismissible>
                                                <i className="me-3 align-middle fs-lg text-danger ri-error-warning-line label-icon"></i><strong>Danger</strong> - Top border alert
                                            </Alert>
                                        </Col>

                                        <Col xl={6}>
                                            <h6>Warning Alert</h6>
                                            <Alert variant="warning" className="alert-top-border" role="alert" dismissible>
                                                <i className="me-3 align-middle fs-lg text-warning ri-alert-line label-icon"></i><strong>Warning</strong> - Top border alert
                                            </Alert>

                                            <h6>Info Alert</h6>
                                            <Alert variant="info" className="alert-top-border" role="alert" dismissible>
                                                <i className="me-3 align-middle fs-lg text-info ri-airplay-line label-icon"></i><strong>Info</strong> - Top border alert
                                            </Alert>

                                            <h6>Light Alert</h6>
                                            <Alert variant="light" className="alert-top-border" role="alert" dismissible>
                                                <i className="ri-mail-line me-3 align-middle fs-lg text-dark"></i><strong>Light</strong> - Top border alert
                                            </Alert>

                                            <h6>Dark Alert</h6>
                                            <Alert variant="dark" className="alert-top-border mb-0" role="alert" dismissible>
                                                <i className="me-3 align-middle fs-lg text-dark ri-refresh-line label-icon"></i><strong>Dark</strong> - Top border alert
                                            </Alert>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TopBorderwithOutlineAlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AlertsTopBorderwithOutline;