import React from 'react';
import { ProgressBar, Row, Col, Card, Tab } from 'react-bootstrap';
import { CustomExample, CustomProgressExample } from './UiProgressCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const CustomProgress = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Custom Progress"
                                description="Use <code>animated-progress custom-progess </code> class to show custom progress with animation."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="mb-4">
                                            <ProgressBar now={15} className="custom-progress" />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar now={25} variant='success' className='custom-progress' />
                                        </div>
                                        <div className="custom-progress mb-4">
                                            <ProgressBar now={50} variant='info' className='custom-progress' />
                                        </div>
                                        <div className="mb-4">
                                            <ProgressBar now={75} variant='warning' className='custom-progress' />
                                        </div>
                                        <div>
                                            <ProgressBar now={100} variant='danger' className='custom-progress' />
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CustomExample />} height={330} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Custom Progress with Label"
                                description="Use
                                        <code>animated-progress custom-progess progress-label</code> class to show
                                        custom progress with animation and label."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <div className="d-flex align-items-center pb-2 mt-4">
                                            <div className="flex-shrink-0 me-3">
                                                <div className="avatar-xs">
                                                    <div className="avatar-title bg-light rounded-circle text-muted fs-lg">
                                                        <i className="bi bi-facebook"></i>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex-grow-1">
                                                <div className="progress animated-progress custom-progress progress-label">
                                                    <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${15}%` }}
                                                        aria-valuenow={15} aria-valuemin={0} aria-valuemax={100}>
                                                        <div className="label">15%</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="d-flex align-items-center py-2">
                                            <div className="flex-shrink-0 me-3">
                                                <div className="avatar-xs">
                                                    <div className="avatar-title bg-light rounded-circle text-muted fs-lg">
                                                        <i className="bi bi-twitter"></i>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex-grow-1">
                                                <div className="progress animated-progress custom-progress progress-label">
                                                    <div className="progress-bar bg-success" role="progressbar" style={{ width: `${25}%` }}
                                                        aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}>
                                                        <div className="label">25%</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        <div className="d-flex align-items-center py-2">
                                            <div className="flex-shrink-0 me-3">
                                                <div className="avatar-xs">
                                                    <div className="avatar-title bg-light rounded-circle text-muted fs-16">
                                                        <i className="bi bi-github"></i>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex-grow-1">
                                                <div className="progress animated-progress custom-progress progress-label">
                                                    <div className="progress-bar bg-info" role="progressbar" style={{ width: `${50}%` }}
                                                        aria-valuenow={50} aria-valuemin={0} aria-valuemax={100}>
                                                        <div className="label">30%</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CustomProgressExample />} height={330} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment >
    )
}

export default CustomProgress;