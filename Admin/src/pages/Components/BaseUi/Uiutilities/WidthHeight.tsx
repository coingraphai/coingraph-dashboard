import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { WidthExample, HeightExample } from './UiUtilityCode'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const WidthHeight = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Width"
                                description="Use <code>w-25</code>,<code>w-50</code>,<code>w-75</code>,<code>w-100</code> or <code>w-auto</code> class to set width <code>25%</code>, <code>50%</code>, <code>75%</code>, <code>100%</code>, or <code>auto</code> by default respectively."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="w-25 p-3 bg-light">Width 25%</div>
                                        <div className="w-50 p-3 bg-light">Width 50%</div>
                                        <div className="w-75 p-3 bg-light">Width 75%</div>
                                        <div className="w-100 p-3 bg-light">Width 100%</div>
                                        <div className="w-auto p-3 bg-light">Width auto</div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<WidthExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Height"
                                description="Use <code>h-25</code>,<code>h-50</code>,<code>h-75</code>,<code>h-100</code> or <code>h-auto</code> class to set height <code>25%</code>, <code>50%</code>, <code>75%</code>, <code>100%</code>, or <code>auto</code> by default respectively."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="text-center" style={{ height: "255px" }}>
                                        <Col>
                                            <div className="h-25 p-3 bg-light">Height25%</div>
                                        </Col>
                                        <Col>
                                            <div className="h-50 p-3 bg-light">Height 50%</div>
                                        </Col>
                                        <Col>
                                            <div className="h-75 p-3 bg-light">Height 75%</div>
                                        </Col>
                                        <Col>
                                            <div className="h-100 p-3 bg-light">Height 100%</div>
                                        </Col>
                                        <Col>
                                            <div className="h-auto p-3 bg-light">Height auto</div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<HeightExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment >
    )
}

export default WidthHeight