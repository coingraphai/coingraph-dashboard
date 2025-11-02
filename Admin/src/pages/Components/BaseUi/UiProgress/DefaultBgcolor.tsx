import React from 'react';
import { ProgressBar, Row, Col, Card, Tab } from 'react-bootstrap';
import { DefaultProgressExample, BackgroundColorExample } from './UiProgressCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const DefaultBgcolor = () => {

    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Default Progress"
                                description="Use <code>progress</code> class to show default progress."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="mb-4">
                                            <ProgressBar now={0} />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar now={25} />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar now={50} />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar now={75} />
                                        </div>
                                        <div>
                                            <ProgressBar now={100} />
                                        </div>
                                    </div>

                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DefaultProgressExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
                <Col xxl={12}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Progress with background color"
                                description="Use <code>bg-</code> class to progress bar class with the below-mentioned color variation to set the background color progress bar."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="mb-4">
                                            <ProgressBar variant='primary' now={15} />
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
                                    <AccordionsCode accordionscodes={<BackgroundColorExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container >
                </Col>
            </Row>
        </React.Fragment >
    )
}

export default DefaultBgcolor