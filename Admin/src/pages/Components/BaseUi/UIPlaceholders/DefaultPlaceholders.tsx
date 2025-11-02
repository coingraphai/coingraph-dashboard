import React from 'react';
import { Card, Col, Image, Row, Tab } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { DefaultPlaceholderExample } from './UiPlaceholderCode';

// import Images
import img1 from 'assets/images/small/img-1.jpg'
import img2 from 'assets/images/small/img-2.jpg'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const DefaultPlaceholders = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Default Placeholder"
                                description='In the example below, we take a typical card component and recreate it with placeholders applied to create a “loading card”.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="justify-content-center">
                                        <Col xl={7}>
                                            <Row className="justify-content-between">
                                                <Col lg={5} sm={6}>
                                                    <Card>
                                                        <Image src={img1} width="341" className="card-img-top" alt="card img" />

                                                        <Card.Body>
                                                            <h5 className="card-title">Card title</h5>
                                                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                                                            <Link to="#" className="btn btn-primary">Go somewhere</Link>
                                                        </Card.Body>
                                                    </Card>
                                                </Col>
                                                <Col lg={5} sm={6}>
                                                    <Card aria-hidden="true">
                                                        <Image src={img2} width="341" className="card-img-top" alt="card dummy img" />
                                                        <Card.Body>
                                                            <h5 className="card-title placeholder-glow">
                                                                <span className="placeholder col-6"></span>
                                                            </h5>
                                                            <p className="card-text placeholder-glow">
                                                                <span className="placeholder col-7"></span>
                                                                <span className="placeholder col-4"></span>
                                                                <span className="placeholder col-4"></span>
                                                                <span className="placeholder col-6"></span>
                                                            </p>
                                                            <Link to="#" className="btn btn-primary disabled placeholder col-6"></Link>
                                                        </Card.Body>
                                                    </Card>
                                                </Col>
                                            </Row>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DefaultPlaceholderExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default DefaultPlaceholders