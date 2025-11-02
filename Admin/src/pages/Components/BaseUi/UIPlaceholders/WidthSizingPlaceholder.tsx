import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { WidthExample, SizingExample } from './UiPlaceholderCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const WidthSizingPlaceholder = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Width"
                                description="Use <code>w-25,w-50,w-75</code> or <code>w-100</code> class to placeholder class to set different widths to the placeholder."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <span className="placeholder w-50"></span>
                                        <span className="placeholder w-75"></span><br></br>
                                        <span className="placeholder w-25"></span>
                                        <span className="placeholder w-100"></span>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<WidthExample />} height={140} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Sizing"
                                description="Use <code>placeholder-lg</code>, <code>placeholder-sm</code>, or <code>placeholder-xs</code> class to placeholder class to set different size placeholder."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="gap-0">
                                        <div className="col-12">
                                            <span className="placeholder placeholder-lg w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder placeholder-sm w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder placeholder-xs w-100"></span>
                                        </div>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SizingExample />} height={117} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default WidthSizingPlaceholder;