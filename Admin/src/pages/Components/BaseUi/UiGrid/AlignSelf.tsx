import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { AlignSelfExample } from './UiGridCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const AlignSelf = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Align Self"
                                description="Use the <code>align-self-start</code>,<code>align-self-center</code>, or <code>align-self-end</code> class respectively to vertically align items with a different position."
                            />

                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">

                                    <div className="bg-light p-3 text-center">
                                        <Row className="g-2" style={{ minHeight: "9rem" }}>
                                            <Col sm={4} className="align-self-start">
                                                <div className="bg-primary-subtle text-primary rounded p-2">
                                                    align-self-start
                                                </div>
                                            </Col>
                                            <Col sm={4} className="align-self-center">
                                                <div className="bg-primary-subtle text-primary rounded p-2">
                                                    align-self-center
                                                </div>
                                            </Col>
                                            <Col sm={4} className="align-self-end">
                                                <div className="bg-primary-subtle text-primary rounded p-2">
                                                    align-self-end
                                                </div>
                                            </Col>
                                        </Row>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AlignSelfExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default AlignSelf;