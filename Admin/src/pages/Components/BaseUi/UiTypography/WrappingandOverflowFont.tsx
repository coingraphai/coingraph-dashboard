import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { TextWrappingExample, FontSizeExample, WordBreakExample } from './UiTypographyCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const WrappingandOverflowFont = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Card>
                        <Tab.Container defaultActiveKey="Preview">
                            <AccordionsHeader
                                title="Text Wrapping and Overflow"
                                description="Use <code>text-wrap</code> class to wrap the text."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="badge bg-primary text-wrap" style={{ width: "6rem" }}>
                                            This text should wrap.
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <p className="text-muted">Use <code>text-nowrap</code> class to prevent text from wrapping.</p>
                                        <div className="text-nowrap border bg-light mt-3" style={{ width: "8rem" }}>
                                            This text should overflow the parent.
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TextWrappingExample />} height={95} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Card>

                    <Card>
                        <Tab.Container defaultActiveKey="Preview">
                            <AccordionsHeader
                                title="Word Break"
                                description="Use <code>text-break</code> class to prevent long strings of text from breaking your components' layout."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <p className="text-break mb-0">mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm</p>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<WordBreakExample />} height={95} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Card>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Font size"
                                description="Use <code>fs-1</code>, <code>fs-2</code>, <code>fs-3</code>, <code>fs-4</code>, <code>fs-5</code>, or <code>fs-6</code>, class to change the font-size respectively."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <p className="fs-1">.fs-1 text</p>
                                        <p className="fs-2">.fs-2 text</p>
                                        <p className="fs-3">.fs-3 text</p>
                                        <p className="fs-4">.fs-4 text</p>
                                        <p className="fs-5">.fs-5 text</p>
                                        <p className="fs-6">.fs-6 text</p>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<FontSizeExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>

                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default WrappingandOverflowFont