import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { HeadingsExample, DisplayHeadingExample } from './UiTypographyCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const FontDisplay = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Font Family</h4>
                        </Card.Header>

                        <Card.Body>
                            <Row>
                                <Col sm={6}>
                                    <div>
                                        <p className="text-muted">Body Font Family</p>
                                        <div>
                                            <p className="display-4 fw-normal">Aa</p>
                                        </div>
                                        <div>
                                            <p className="mb-2">Font Family</p>
                                            <h5 className="text-muted mb-0">"Comme", sans-serif</h5>
                                        </div>
                                    </div>
                                </Col>

                                <Col sm={6}>
                                    <div className="mt-4 mt-sm-0">
                                        <p className='text-muted'>Heading Font Family</p>
                                        <div>
                                            <h1 className="display-4 fw-semibold">Aa</h1>
                                        </div>
                                        <div>
                                            <p className="mb-2">Font Family</p>
                                            <h5 className="text-muted mb-0">"Comme", sans-serif</h5>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>

                    <Card>
                        <Tab.Container defaultActiveKey="Preview">
                            <AccordionsHeader
                                title="Headings"
                                description={`All HTML headings, <code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code>, are available.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <h1 className="mb-3">h1. Bootstrap heading <small className="text-muted">Semibold 2.03125rem (32.5px)</small></h1>
                                        <h2 className="mb-3">h2. Bootstrap heading <small className="text-muted">Semibold 1.625rem (26px)</small></h2>
                                        <h3 className="mb-3">h3. Bootstrap heading <small className="text-muted">Semibold 1.42188rem (22.8px)</small></h3>
                                        <h4 className="mb-3">h4. Bootstrap heading <small className="text-muted">Semibold 1.21875rem (19.5px)</small></h4>
                                        <h5 className="mb-3">h5. Bootstrap heading <small className="text-muted">Semibold 1.01563rem (16.25px)</small></h5>
                                        <h6 className="mb-1">h6. Bootstrap heading <small className="text-muted">Semibold 0.8125rem (13px)</small></h6>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<HeadingsExample />} height={233} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Card>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Display Headings"
                                description="Traditional heading elements are designed to work best in the meat of your page content."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <h1 className="display-1 mb-4">Display 1</h1>
                                        <h1 className="display-2 mb-4">Display 2</h1>
                                        <h1 className="display-3 mb-4">Display 3</h1>
                                        <h1 className="display-4 mb-4">Display 4</h1>
                                        <h1 className="display-5 mb-4">Display 5</h1>
                                        <h1 className="display-6 mb-0">Display 6</h1>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DisplayHeadingExample />} height={233} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default FontDisplay