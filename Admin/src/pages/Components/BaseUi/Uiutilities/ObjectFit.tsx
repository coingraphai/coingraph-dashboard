import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { ObjectFitExample } from './UiUtilityCode';

// import Images
import img3 from "assets/images/small/img-3.jpg"
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const ObjectFit = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Object Fit"
                                description={`Use the object fit utilities to modify how the content of a replaced element, such as an <code>&lt;img&gt;</code> or <code>&lt;video&gt;</code>, should be resized to fit its container.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className='g-4'>
                                        <Col md={2} className='col-lg'>
                                            <div className="text-center">
                                                <img src={img3} alt="" height="230" width="200" className="rounded object-fit-cover" />
                                                <p className="mt-2 mb-0"><code>.object-fit-cover</code></p>
                                            </div>
                                        </Col>
                                        <Col md={2} className='col-lg'>
                                            <div className="text-center">
                                                <img src={img3} alt="" height="230" width="200" className="rounded object-fit-contain border" />
                                                <p className="mt-2 mb-0"><code>.object-fit-contain</code></p>
                                            </div>
                                        </Col>
                                        <Col md={2} className='col-lg'>
                                            <div className="text-center">
                                                <img src={img3} alt="" height="230" width="200" className="rounded object-fit-fill border" />
                                                <p className="mt-2 mb-0"><code>.object-fit-fill</code></p>
                                            </div>
                                        </Col>
                                        <Col md={2} className='col-lg'>
                                            <div className="text-center">
                                                <img src={img3} alt="" height="230" width="200" className="rounded object-fit-scale border" />
                                                <p className="mt-2 mb-0"><code>.object-fit-scale</code></p>
                                            </div>
                                        </Col>
                                        <Col md={2} className='col-lg'>
                                            <div className="text-center">
                                                <img src={img3} alt="" height="230" width="200" className="rounded object-fit-none" />
                                                <p className="mt-2 mb-0"><code>.object-fit-none</code></p>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ObjectFitExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default ObjectFit