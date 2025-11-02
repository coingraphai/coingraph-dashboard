import React from 'react';
import { Row, Col, Card, Image, Tab } from 'react-bootstrap';

import { FiguresExample, ResponsiveExample } from './UiImageCode';

// import Images
import img2 from 'assets/images/small/img-2.jpg'
import img4 from 'assets/images/small/img-4.jpg'
import img5 from 'assets/images/small/img-5.jpg'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const FiguresResponsiveImages = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xl={8}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Figures"
                                description={`Use the included <code>figure</code>, <code>figure-img</code> and <code>figure-caption</code> classes to provide some baseline styles for the HTML5 <code>&lt;figure&gt;</code> and <code>&lt;figcaption&gt;</code> elements.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="g-3">
                                        <Col sm={6}>
                                            <figure className="figure mb-0">
                                                <Image src={img4} className="figure-img img-fluid rounded" alt="..." />
                                                <figcaption className="figure-caption">A caption for the above image.</figcaption>
                                            </figure>
                                        </Col>
                                        <Col sm={6}>
                                            <figure className="figure mb-0">
                                                <Image src={img5} className="figure-img img-fluid rounded" alt="..." />
                                                <figcaption className="figure-caption text-end">A caption for the above image.</figcaption>
                                            </figure>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<FiguresExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xl={4}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Responsive Images"
                                description="Responsive Images with <code>img-fluid,max-width: 100%; and height: auto;</code> to the image so that it scales with the parent width."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <Image src={img2} className="img-fluid" alt="Responsive image" />
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ResponsiveExample />} height={72} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default FiguresResponsiveImages