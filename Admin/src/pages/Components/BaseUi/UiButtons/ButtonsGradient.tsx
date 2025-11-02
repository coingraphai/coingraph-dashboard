import React from "react";
import { Card, Col, Row, Tab, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { GradientButtonsExample, LabelButtonsExample } from "../UiButtons/ButtonsCode";
import { Link } from "react-router-dom";

const ButtonsGradient = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Gradient Buttons"
                                description="Use <code>bg-gradient </code>class to create a gradient button."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button className='bg-gradient' variant="primary">Primary</Button>
                                        <Button className='bg-gradient' variant="secondary">Secondary</Button>
                                        <Button className='bg-gradient' variant="success">Success</Button>
                                        <Button className='bg-gradient' variant="info">Info</Button>
                                        <Button className='bg-gradient' variant="warning">Warning</Button>
                                        <Button className='bg-gradient' variant="danger">Danger</Button>
                                        <Button className='bg-gradient' variant="dark">Dark</Button>
                                        <Button className='bg-gradient' variant="light">Light</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<GradientButtonsExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Buttons with Label"
                                description="Use <code>btn-label </code>class to create a button with the label."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col lg={4}>
                                            <div className="d-flex flex-wrap gap-2 mb-3 mb-lg-0">
                                                <Link to="#" className="btn btn-primary btn-label">
                                                    <div className="d-flex">
                                                        <div className="flex-shrink-0">
                                                            <i className="ri-user-smile-line label-icon align-middle fs-lg me-2"></i>
                                                        </div>
                                                        <div className="flex-grow-1">  Primary </div>
                                                    </div>
                                                </Link>
                                                <Button className="btn-label" variant='success'><i
                                                    className="ri-check-double-line label-icon align-middle fs-lg me-2"></i>
                                                    Success</Button>
                                                <Button className="btn-label" variant='warning'><i
                                                    className="ri-error-warning-line label-icon align-middle fs-lg me-2 "></i>
                                                    Warning</Button>
                                            </div>
                                        </Col>

                                        <Col lg={4}>
                                            <div className="d-flex flex-wrap gap-2 mb-3 mb-lg-0">
                                                <Button type="button" variant="primary" className="btn-label rounded-pill"><i className="ri-user-smile-line label-icon align-middle rounded-pill fs-lg me-2"></i> Primary</Button>
                                                <Button type="button" variant="success" className="btn-label rounded-pill"><i className="ri-check-double-line label-icon align-middle rounded-pill fs-lg me-2"></i> Success</Button>
                                                <Button type="button" variant="warning" className="btn-label rounded-pill"><i className="ri-error-warning-line label-icon align-middle rounded-pill fs-lg me-2 "></i> Warning</Button>
                                            </div>
                                        </Col>
                                        <Col lg={4}>
                                            <div className="d-flex flex-wrap gap-2">
                                                <Button type="button" variant="primary" className="btn-label right"><i className="ri-user-smile-line label-icon align-middle fs-lg ms-2"></i> Primary</Button>
                                                <Button type="button" variant="success" className="btn-label right rounded-pill"><i className="ri-check-double-line label-icon align-middle rounded-pill fs-lg ms-2"></i> Success</Button>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<LabelButtonsExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default ButtonsGradient;