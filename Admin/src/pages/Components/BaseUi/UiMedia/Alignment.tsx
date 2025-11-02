import React from 'react';
import { Card, Col, Image, Tab } from 'react-bootstrap';
import { MediaExample } from './UiMediaCode';

// import Images
import avatar2 from 'assets/images/users/avatar-2.jpg';
import avatar6 from 'assets/images/users/avatar-6.jpg';
import avatar8 from 'assets/images/users/avatar-8.jpg';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const MediaAlignment = () => {
    return (
        <React.Fragment>
            <Col lg={12}>
                <Tab.Container defaultActiveKey="Preview">
                    <Card>
                        <AccordionsHeader
                            title="Media Alignment"
                            description="The images or other media can be aligned top, middle, or bottom. The default is top aligned."
                        />
                        <Tab.Content as={Card.Body}>
                            <Tab.Pane eventKey="Preview">
                                <div>
                                    <div className="d-flex align-items-start text-muted mb-4">
                                        <div className="flex-shrink-0 me-3">
                                            <Image src={avatar2} className="avatar-sm rounded" alt="..." />
                                        </div>

                                        <div className="flex-grow-1">
                                            <h5 className="fs-md">Top Aligned media</h5>
                                            <p className="mb-1">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>
                                            <p className="mb-0">Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center text-muted mb-4">
                                        <div className="flex-shrink-0 me-3">
                                            <Image src={avatar6} className="avatar-sm rounded" alt="..." />
                                        </div>

                                        <div className="flex-grow-1">
                                            <h5 className="fs-md">Center Aligned media</h5>
                                            <p className="mb-1">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>
                                            <p className="mb-0">Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-end text-muted">
                                        <div className="flex-shrink-0 me-3">
                                            <Image src={avatar8} className="avatar-sm rounded" alt="..." />
                                        </div>
                                        <div className="flex-grow-1">
                                            <h5 className="fs-md">Bottom Aligned media</h5>
                                            <p className="mb-1">Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>
                                            <p className="mb-0">Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
                                        </div>
                                    </div>
                                </div>
                            </Tab.Pane>
                            <Tab.Pane eventKey="HTML">
                                <AccordionsCode accordionscodes={<MediaExample />} height={310} />
                            </Tab.Pane>
                        </Tab.Content>
                    </Card>
                </Tab.Container>
            </Col>
        </React.Fragment>
    )
}

export default MediaAlignment;