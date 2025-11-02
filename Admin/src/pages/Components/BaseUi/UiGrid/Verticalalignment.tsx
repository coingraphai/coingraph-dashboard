import React from 'react';
import { Card, Row, Col, Tab } from 'react-bootstrap';
import { VerticalStartExample, VerticalCenterExample, VerticalEndExample } from './UiGridCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const Verticalalignment = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Vertical alignment (align-items-start)"
                                description="Use <code>align-items-start</code> class to vertically align-items at the start."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="bg-light p-3 text-center">
                                        <Row className="align-items-start" style={{ minHeight: "6rem" }}>
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2">
                                                    col-sm-4
                                                </div>
                                            </Col>
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2 mt-2 mt-sm-0">
                                                    col-sm-4
                                                </div>
                                            </Col>
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2 mt-2 mt-sm-0">
                                                    col-sm-4
                                                </div>
                                            </Col>
                                        </Row>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<VerticalStartExample />} height={250} />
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
                                title="Vertical alignment (align-items-center)"
                                description="Use <code>align-items-center</code> class to vertically align-items at the center."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">

                                    <div className="bg-light p-3 text-center">
                                        <Row className="align-items-center" style={{ minHeight: "6rem" }}>
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2">
                                                    col-sm-4
                                                </div>
                                            </Col>
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2 mt-2 mt-sm-0">
                                                    col-sm-4
                                                </div>
                                            </Col>
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2 mt-2 mt-sm-0">
                                                    col-sm-4
                                                </div>
                                            </Col>
                                        </Row>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<VerticalCenterExample />} height={250} />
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
                                title="Vertical alignment (align-items-end)"
                                description="Use <code>align-items-end</code> class to vertically align-items at the end."
                            />

                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="bg-light p-3 text-center">
                                        <Row className="align-items-end" style={{ minHeight: "6rem" }}>
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2">
                                                    col-sm-4
                                                </div>
                                            </Col>
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2 mt-2 mt-sm-0">
                                                    col-sm-4
                                                </div>
                                            </Col>
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2 mt-2 mt-sm-0">
                                                    col-sm-4
                                                </div>
                                            </Col>
                                        </Row>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<VerticalEndExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default Verticalalignment