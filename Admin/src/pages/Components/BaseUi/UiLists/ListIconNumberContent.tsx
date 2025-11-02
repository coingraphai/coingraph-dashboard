import React from 'react';
import { Row, Col, Card, ListGroup, Image, Tab } from 'react-bootstrap';
import { ListIconExample, ListNumberedExample, CustomListExample } from './UiListsCode';

// import Images
import avatar2 from 'assets/images/users/avatar-2.jpg'
import avatar3 from 'assets/images/users/avatar-3.jpg'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';
import SimpleBar from 'simplebar-react';


const IconNumberContent = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={4} xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="List with Icon"
                                description="Use icons to any list group item to show icons to list group items."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ListGroup>
                                        <ListGroup.Item><i className="bi bi-check align-middle lh-1 me-2"></i> Send the billing agreement</ListGroup.Item>
                                        <ListGroup.Item><i className="bi bi-check align-middle lh-1 me-2"></i> Send over all the documentation.</ListGroup.Item>
                                        <ListGroup.Item><i className="bi bi-check align-middle lh-1 me-2"></i> Meeting with daron to review the intake form</ListGroup.Item>
                                        <ListGroup.Item><i className="bi bi-check align-middle lh-1 me-2"></i> Check uikings theme and give customer support</ListGroup.Item>
                                        <ListGroup.Item><i className="bi bi-check align-middle lh-1 me-2"></i> Start making a presentation</ListGroup.Item>
                                    </ListGroup>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ListIconExample />} height={170} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={4} xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="List with Numbered"
                                description={`Use <code>list-group-numbered</code> class (optionally use an <code>&lt;ol&gt;</code> element) to show numbered list group items. `}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ListGroup as='ol' className="list-group-numbered">
                                        <ListGroup.Item>Send the billing agreement</ListGroup.Item>
                                        <ListGroup.Item>Send over all the documentation.</ListGroup.Item>
                                        <ListGroup.Item>Meeting with daron to review the intake form</ListGroup.Item>
                                        <ListGroup.Item>Check uikings theme and give customer support</ListGroup.Item>
                                        <ListGroup.Item>Start making a presentation</ListGroup.Item>
                                    </ListGroup>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ListNumberedExample />} height={128} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={4} xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Custom Content Lists"
                                description={`Add nearly any HTML within, even for linked list groups like the one below, with the help of <a href="https://getbootstrap.com/docs/5.1/utilities/flex/">flexbox utilities</a>.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <SimpleBar style={{ maxHeight: "215px" }}>
                                        <ListGroup as='ul' className="mb-1">
                                            <ListGroup.Item>
                                                <div className="d-flex align-items-center">
                                                    <div className="flex-grow-1">
                                                        <div className="d-flex">
                                                            <div className="flex-shrink-0 avatar-xs">
                                                                <div className="avatar-title bg-danger-subtle text-danger rounded">
                                                                    <i className="ri-netflix-fill"></i>
                                                                </div>
                                                            </div>
                                                            <div className="flex-shrink-0 ms-2">
                                                                <h6 className="fs-md mb-0">Netfilx</h6>
                                                                <small className="text-muted">2 min Ago</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex-shrink-0">
                                                        <span className="text-danger">-$25.50</span>
                                                    </div>
                                                </div>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <div className="d-flex align-items-center">
                                                    <div className="flex-grow-1">
                                                        <div className="d-flex">
                                                            <div className="flex-shrink-0 avatar-xs">
                                                                <div className="avatar-title bg-success-subtle text-success rounded">
                                                                    <i className="ri-spotify-fill"></i>
                                                                </div>
                                                            </div>
                                                            <div className="flex-shrink-0 ms-2">
                                                                <h6 className="fs-md mb-0">Spotify</h6>
                                                                <small className="text-muted">5 days Ago</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex-shrink-0">
                                                        <span className="text-success">$48.25</span>
                                                    </div>
                                                </div>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <div className="d-flex align-items-center">
                                                    <div className="flex-grow-1">
                                                        <div className="d-flex">
                                                            <div className="flex-shrink-0">
                                                                <Image src={avatar2} alt="" className="avatar-xs rounded" />
                                                            </div>
                                                            <div className="flex-shrink-0 ms-2">
                                                                <h6 className="fs-md mb-0">Emily Slater</h6>
                                                                <small className="text-muted">8 days Ago</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex-shrink-0">
                                                        <span className="text-success">$354.90</span>
                                                    </div>
                                                </div>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <div className="d-flex align-items-center">
                                                    <div className="flex-grow-1">
                                                        <div className="d-flex">
                                                            <div className="flex-shrink-0 avatar-xs">
                                                                <div className="avatar-title bg-secondary-subtle text-secondary rounded">
                                                                    <i className="ri-paypal-fill"></i>
                                                                </div>
                                                            </div>
                                                            <div className="flex-shrink-0 ms-2">
                                                                <h6 className="fs-md mb-0">Paypal</h6>
                                                                <small className="text-muted">1 month Ago</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex-shrink-0">
                                                        <span className="text-danger">-$12.22</span>
                                                    </div>
                                                </div>
                                            </ListGroup.Item>
                                            <ListGroup.Item>
                                                <div className="d-flex align-items-center">
                                                    <div className="flex-grow-1">
                                                        <div className="d-flex">
                                                            <div className="flex-shrink-0">
                                                                <Image src={avatar3} alt="" className="avatar-xs rounded" />
                                                            </div>
                                                            <div className="flex-shrink-0 ms-2">
                                                                <h6 className="fs-md mb-0">Harvey Wells</h6>
                                                                <small className="text-muted">4 month Ago</small>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex-shrink-0">
                                                        <span className="text-success">-$459.78</span>
                                                    </div>
                                                </div>
                                            </ListGroup.Item>
                                        </ListGroup>
                                    </SimpleBar>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CustomListExample />} height={200} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default IconNumberContent;