import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { ColorExample } from './UiPlaceholderCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const ColorPlaceholder = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Color"
                                description="Use <code>bg-</code> class with the below-mentioned color variation to set a custom color."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="g-2">
                                        <div className="col-12">
                                            <span className="placeholder w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder bg-primary w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder bg-secondary w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder bg-success w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder bg-danger w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder bg-warning w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder bg-info w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder bg-light w-100"></span>
                                        </div>
                                        <div className="col-12">
                                            <span className="placeholder bg-dark w-100"></span>
                                        </div>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ColorExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default ColorPlaceholder