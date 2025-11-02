import React from 'react';
import { ProgressBar, Row, Col, Card, Button, Tab } from 'react-bootstrap';
import { ContentProgressExmaple, ProgressWithStepExample, StepProgressArrowExample } from './UiProgressCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const ContentStep = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Content Progress"
                                description="Example of progress with content wrapped in progress."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Card className="bg-light overflow-hidden shadow-none">
                                        <Card.Body>
                                            <div className="d-flex">
                                                <div className="flex-grow-1">
                                                    <h6 className="mb-0"><b className="text-secondary">30%</b> Update in progress...</h6>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <h6 className="mb-0">1 min left</h6>
                                                </div>
                                            </div>
                                        </Card.Body>
                                        <div className="bg-soft-secondary rounded-0">
                                            <ProgressBar now={30} variant='secondary' />
                                        </div>
                                    </Card>

                                    <Card className="bg-light overflow-hidden shadow-none">
                                        <Card.Body>
                                            <div className="d-flex">
                                                <div className="flex-grow-1">
                                                    <h6 className="mb-0"><b className="text-success">60%</b> Update in progress...</h6>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <h6 className="mb-0">45s left</h6>
                                                </div>
                                            </div>
                                        </Card.Body>
                                        <div className="bg-soft-success rounded-0">
                                            <ProgressBar now={60} variant='success' />
                                        </div>
                                    </Card>

                                    <Card className="bg-light overflow-hidden shadow-none">
                                        <Card.Body>
                                            <div className="d-flex">
                                                <div className="flex-grow-1">
                                                    <h6 className="mb-0"><b className="text-danger">82%</b> Update in progress...</h6>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <h6 className="mb-0">25s left</h6>
                                                </div>
                                            </div>
                                        </Card.Body>
                                        <div className="bg-soft-danger rounded-0">
                                            <ProgressBar now={82} variant='danger' />
                                        </div>
                                    </Card>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ContentProgressExmaple />} height={345} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={12}>
                    <Card>
                        <Tab.Container defaultActiveKey="Preview">
                            <AccordionsHeader
                                title="Progress with Steps"
                                description="Here is the example of progress which is represented by steps completion."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="position-relative m-4">
                                        <div className="progress" style={{ height: "1px" }}>
                                            <div className="progress-bar" role="progressbar" style={{ width: `${50}%` }}
                                                aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}>
                                            </div>
                                        </div>
                                        <Button className="position-absolute top-0 start-0 translate-middle btn btn-sm btn-primary rounded-pill" style={{ width: "2rem", height: "2rem" }}>1</Button>
                                        <Button className="position-absolute top-0 start-50 translate-middle btn btn-sm btn-primary rounded-pill" style={{ width: "2rem", height: "2rem" }}>2</Button>
                                        <Button className="position-absolute top-0 start-100 translate-middle btn btn-sm btn-light rounded-pill" style={{ width: "2rem", height: "2rem" }}>3</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ProgressWithStepExample />} height={180} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Card>

                    <Card>
                        <Tab.Container defaultActiveKey="Preview">
                            <AccordionsHeader
                                title="Step Progress with Arrow"
                                description="Use <code>progress-step-arrow </code>class to create step progress with an arrow."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ProgressBar className='progress-step-arrow progress-info'>
                                        <ProgressBar now={100} className='active' label={'Step1'} />
                                        <ProgressBar now={100} className='pending' label={'Step2'} />
                                        <ProgressBar now={100} variant='light text-dark' label={'Step3'} />
                                    </ProgressBar>

                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<StepProgressArrowExample />} height={120} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default ContentStep