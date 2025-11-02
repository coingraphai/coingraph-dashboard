import React from "react";
import { Card, Col, Row, Tab } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { FocusRingUtilitiesExample } from "../UiButtons/ButtonsCode";
import { Link } from "react-router-dom";

const FocusRingUtilities = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Focus Ring Utilities"
                                description='In addition to <code>.focus-ring</code>, we have several <code>.focus-ring-*</code> utilities to modify the helper class defaults. Modify the color with any of our <a href="ui-colors.html">theme colors</a>. Note that the light and dark variants may not be visible on all background colors given current color mode support.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col lg={6}>
                                            <p><Link to="#!"
                                                className="d-inline-flex focus-ring focus-ring-primary py-1 px-2 text-decoration-none border rounded-2">Primary
                                                focus</Link></p>
                                            <p><Link to="#!"
                                                className="d-inline-flex focus-ring focus-ring-secondary py-1 px-2 text-decoration-none border rounded-2">Secondary
                                                focus</Link></p>
                                            <p><Link to="#!"
                                                className="d-inline-flex focus-ring focus-ring-success py-1 px-2 text-decoration-none border rounded-2">Success
                                                focus</Link></p>
                                            <p className="mb-lg-0"><Link to="#!"
                                                className="d-inline-flex focus-ring focus-ring-danger py-1 px-2 text-decoration-none border rounded-2">Danger
                                                focus</Link></p>
                                        </Col>
                                        <Col lg={6}>
                                            <p><Link to="#!"
                                                className="d-inline-flex focus-ring focus-ring-warning py-1 px-2 text-decoration-none border rounded-2">Warning
                                                focus</Link></p>
                                            <p><Link to="#!"
                                                className="d-inline-flex focus-ring focus-ring-info py-1 px-2 text-decoration-none border rounded-2">Info
                                                focus</Link></p>
                                            <p><Link to="#!"
                                                className="d-inline-flex focus-ring focus-ring-light py-1 px-2 text-decoration-none border rounded-2">Light
                                                focus</Link></p>
                                            <p className="mb-0"><Link to="#!"
                                                className="d-inline-flex focus-ring focus-ring-dark py-1 px-2 text-decoration-none border rounded-2">Dark
                                                focus</Link></p>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<FocusRingUtilitiesExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default FocusRingUtilities;