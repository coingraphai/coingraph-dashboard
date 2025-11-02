import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { AdditionalContentAlertsExample } from "../UiAlerts/AlertsCode";


const AlertsAdditionalContent = () => {
    return (
        <React.Fragment>

            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Additional Content Alerts"
                                description="Use the <code>alert-additional</code> class and Use the <code>alert-</code> class to HTML elements like headings, paragraphs, dividers etc."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            <h6>Primary Alert</h6>
                                            <Alert variant="primary" className="alert-additional" role="alert" dismissible>
                                                <div className="alert-body">
                                                    <div className="d-flex">
                                                        <div className="flex-shrink-0 me-3">
                                                            <i className="ri-error-warning-line fs-lg align-middle"></i>
                                                        </div>
                                                        <div className="flex-grow-1">
                                                            <Alert.Heading as="h5">Well done !</Alert.Heading>
                                                            <p className="mb-0">Aww yeah, you successfully read this important alert message. </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="alert-content">
                                                    <p className="mb-0">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
                                                </div>
                                            </Alert>
                                            <h6>Danger Alert</h6>
                                            <Alert variant="danger" className="alert-additional mb-xl-0" role="alert" dismissible>
                                                <div className="alert-body">
                                                    <div className="d-flex">
                                                        <div className="flex-shrink-0 me-3">
                                                            <i className="ri-alert-line fs-lg align-middle"></i>
                                                        </div>
                                                        <div className="flex-grow-1">
                                                            <Alert.Heading as="h5">Something is very wrong!</Alert.Heading>
                                                            <p className="mb-0">Change a few things up and try submitting again.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="alert-content">
                                                    <p className="mb-0">Whenever you need to, be sure to use margin
                                                        utilities to keep things nice and tidy.</p>
                                                </div>
                                            </Alert>
                                        </Col>

                                        <Col xl={6}>
                                            <h6>Success Alert</h6>
                                            <Alert variant="success" role="alert" className="alert-additional" dismissible>
                                                <div className="alert-body">
                                                    <div className="d-flex">
                                                        <div className="flex-shrink-0 me-3">
                                                            <i className="ri-notification-off-line fs-lg align-middle"></i>
                                                        </div>
                                                        <div className="flex-grow-1">
                                                            <Alert.Heading as="h5">Yey! Everything worked!</Alert.Heading>
                                                            <p className="mb-0">This alert needs your attention, but it's not super important.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="alert-content">
                                                    <p className="mb-0">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
                                                </div>
                                            </Alert>

                                            <h6>Warning Alert</h6>
                                            <Alert variant="warning" className="alert-additional mb-0" role="alert" dismissible>
                                                <div className="alert-body">
                                                    <div className="d-flex">
                                                        <div className="flex-shrink-0 me-3">
                                                            <i className="ri-alert-line fs-lg align-middle"></i>
                                                        </div>
                                                        <div className="flex-grow-1">
                                                            <Alert.Heading as="h5">Uh oh, something went wrong!</Alert.Heading>
                                                            <p className="mb-0">Better check yourself, you're not looking too good.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="alert-content">
                                                    <p className="mb-0">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
                                                </div>
                                            </Alert>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AdditionalContentAlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>

        </React.Fragment>
    );
}

export default AlertsAdditionalContent;