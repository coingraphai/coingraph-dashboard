import React from 'react';
import { ProgressBar, Row, Col, Card, Tab } from 'react-bootstrap';
import { GradientExample, AnimatedExample } from './UiProgressCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const GradientAnimated = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Gradient Progress"
                                description="Use <code>bg-gradient</code> class to show gradient progress bar."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="mb-4">
                                            <ProgressBar now={15} />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar variant='success' now={25} />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar variant='info' now={50} />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar variant='warning' now={75} />
                                        </div>
                                        <div>
                                            <ProgressBar variant='danger' now={100} />
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<GradientExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Animated Progress"
                                description="Use <code>animated-progress</code> class to show progress with animation."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="mb-4">
                                            <ProgressBar animated now={15} />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar animated variant='success' now={25} />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar animated variant='info' now={50} />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar animated variant='warning' now={75} />
                                        </div>
                                        <div>
                                            <ProgressBar animated variant='danger' now={100} />
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AnimatedExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default GradientAnimated