import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { HorizontalAlignExample } from './UiGridCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const HorizontalAlignment = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Horizontal Alignment"
                                description="Use the <code>justify-content-start</code>,<code>justify-content-center</code>, or <code>justify-content-end</code> class respectively to horizontally align items with a different position."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="bg-light p-3 text-center">
                                        <Row className="justify-content-start">
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2">
                                                    justify-content-start
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row className="justify-content-center">
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2 mt-2 mt-sm-0">
                                                    justify-content-center
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row className="justify-content-end">
                                            <Col sm={4}>
                                                <div className="bg-primary-subtle text-primary rounded p-2 mt-2 mt-sm-0">
                                                    justify-content-end
                                                </div>
                                            </Col>
                                        </Row>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<HorizontalAlignExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default HorizontalAlignment