import React from 'react';
import { ProgressBar, Row, Col, Card, Tab } from 'react-bootstrap';
import { HeightExample, StripedExample, AnimatedStripedExample } from './UiProgressCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const HeightStriped = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Height"
                                description="Use <code>progress-sm</code>, <code>progress-lg</code>, or
                                <code>progress-xl</code> class to set the different heights of progress."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="mb-4">
                                            <h5 className="fs-sm">Small Progress</h5>
                                            <div>
                                                <ProgressBar now={25} className="progress-sm" />
                                            </div>
                                        </div>
                                        <div className="mb-4">
                                            <h5 className="fs-sm">Default Progress </h5>
                                            <div>
                                                <ProgressBar variant='success' now={40} />
                                            </div>
                                        </div>
                                        <div className="mb-4">
                                            <h5 className="fs-sm">Large Progress</h5>
                                            <div>
                                                <ProgressBar variant='warning' now={50} className="progress-lg" />
                                            </div>
                                        </div>
                                        <div>
                                            <h5 className="fs-sm">Extra Large Progress</h5>
                                            <div>
                                                <ProgressBar variant='danger' now={70} className="progress-xl" />
                                            </div>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<HeightExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Card>
                        <Tab.Container defaultActiveKey="Preview">
                            <AccordionsHeader
                                title="Striped Progress"
                                description="Use <code>progress-bar-striped</code> class to add strip to the progress."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="mb-4">
                                            <ProgressBar striped now={25} />
                                        </div>
                                        <div>
                                            <ProgressBar variant='success' striped now={40} />
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<StripedExample />} height={190} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Card>

                    <Card>
                        <Tab.Container defaultActiveKey="Preview">
                            <AccordionsHeader
                                title="Animated Striped Progress"
                                description="Use <code>progress-bar-striped progress-bar-animated</code> class to add strip with animation to the progress."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <ProgressBar striped animated now={75} />
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AnimatedStripedExample />} height={100} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default HeightStriped