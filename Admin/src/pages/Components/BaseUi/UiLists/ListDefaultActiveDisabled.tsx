import React from 'react';
import { Row, Col, Card, ListGroup, Tab } from 'react-bootstrap';
import { DefaultListExample, ActiveItemExample, DisabledItemExample } from './UiListsCode';

// import Images
import avatar1 from 'assets/images/users/avatar-1.jpg'
import avatar2 from 'assets/images/users/avatar-2.jpg'
import avatar3 from 'assets/images/users/avatar-3.jpg'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const DefaultActiveDisabled = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={4} xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Default List"
                                description="Use <code>list-group</code> class in an unordered list and <code>list-group-item</code> class to create a default list group."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <ListGroup as='ul'>
                                            <ListGroup.Item><i className="ri-bill-line align-middle me-2"></i> Send the billing agreement</ListGroup.Item>
                                            <ListGroup.Item><i className="ri-file-copy-2-line align-middle me-2"></i>Send over all the documentation.</ListGroup.Item>
                                            <ListGroup.Item><i className="ri-question-answer-line align-middle me-2"></i>Meeting with daron to review the intake form</ListGroup.Item>
                                            <ListGroup.Item><i className="ri-secure-payment-line align-middle me-2"></i>Check uikings theme and give customer support</ListGroup.Item>
                                        </ListGroup>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DefaultListExample />} height={150} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={4} xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Active Item"
                                description="Use <code>active</code> class to <code>list-group-item</code> to indicate the current active selection."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <ListGroup as='ul'>
                                            <ListGroup.Item as='li' active>Send the billing agreement</ListGroup.Item>
                                            <ListGroup.Item as='li'>Send over all the documentation.</ListGroup.Item>
                                            <ListGroup.Item as='li'>Meeting with daron to review the intake form</ListGroup.Item>
                                            <ListGroup.Item as='li'>Check uikings theme and give customer support</ListGroup.Item>
                                            <ListGroup.Item as='li'>Start making a presentation</ListGroup.Item>
                                        </ListGroup>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ActiveItemExample />} height={170} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={4} xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Disabled Items"
                                description="Use <code>disabled</code> class to <code>list-group-item</code> to make it <em>appear</em> disabled."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">

                                    <ListGroup as='ul'>
                                        <ListGroup.Item disabled aria-disabled="true">
                                            <div className="d-flex align-items-center">
                                                <div className="flex-shrink-0">
                                                    <img src={avatar1} alt="" className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-2">
                                                    James Ballard
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <div className="d-flex align-items-center">
                                                <div className="flex-shrink-0">
                                                    <img src={avatar2} alt="" className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-2">
                                                    Nancy Martino
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <div className="d-flex align-items-center">
                                                <div className="flex-shrink-0">
                                                    <img src={avatar3} alt="" className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-2">
                                                    Henry Baird
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <div className="d-flex align-items-center">
                                                <div className="flex-shrink-0">
                                                    <img src={avatar3} alt="" className="avatar-xs rounded-circle" />
                                                </div>
                                                <div className="flex-grow-1 ms-2">
                                                    Erica Kernan
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                    </ListGroup>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DisabledItemExample />} height={200} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>

                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default DefaultActiveDisabled;