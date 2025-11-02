import React from 'react';
import { Col, Row, Card, Image, Tab } from 'react-bootstrap';
import { ImgRoundedCircleExample, ImgThumbnailsExample } from './UiImageCode';


// import Images
import img3 from 'assets/images/small/img-3.jpg'
import img4 from 'assets/images/small/img-4.jpg'


import avatar3 from 'assets/images/users/avatar-3.jpg'
import avatar4 from 'assets/images/users/avatar-4.jpg'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const ImageRoundedCircle = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Image Rounded & Circle"
                                description="Use
                                <code>rounded</code> class and <code>rounded-circle</code> class to show an image with a round border and rounded shape respectively."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="align-items-center">
                                        <Col md={6}>
                                            <Image className="rounded" alt="200x200" width="200" src={img4} data-holder-rendered="true" />
                                        </Col>
                                        <Col md={6}>
                                            <div className="mt-4 mt-md-0">
                                                <Image className="rounded-circle avatar-xl" alt="200x200" src={avatar4} data-holder-rendered="true" />
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ImgRoundedCircleExample />} height={100} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={12}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Image Thumbnails"
                                description="Use <code>img-thumbnail</code> class to give an image rounded 1px border appearance"
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">

                                    <Row>
                                        <div className="col-6">
                                            <Image className="img-thumbnail" alt="200x200" width="200" src={img3} data-holder-rendered="true" />
                                        </div>
                                        <div className="col-6">
                                            <div className="mt-4 mt-md-0">
                                                <Image className="img-thumbnail rounded-circle avatar-xl" alt="200x200" src={avatar3} data-holder-rendered="true" />
                                            </div>
                                        </div>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ImgThumbnailsExample />} height={95} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment >
    )
}

export default ImageRoundedCircle;