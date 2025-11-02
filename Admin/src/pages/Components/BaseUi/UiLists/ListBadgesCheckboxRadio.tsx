import React from 'react';
import { Row, Col, Card, ListGroup, Tab } from 'react-bootstrap';
import { ListBadgeExample, ListCheckboxsExample, ListRadiosExample } from './UiListsCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const BadgesCheckboxRadio = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={4} xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="List with Badges"
                                description={`Use badges to any list group item to show unread counts, activity, and more with the help of some <a href="https://getbootstrap.com/docs/5.1/utilities/">utilities</a>.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ListGroup as='ul'>
                                        <ListGroup.Item className="d-flex justify-content-between align-items-center">
                                            Send the billing agreement <span className="badge bg-success">High</span>
                                        </ListGroup.Item>
                                        <ListGroup.Item className="d-flex justify-content-between align-items-center">
                                            Send over all the documentation
                                        </ListGroup.Item>
                                        <ListGroup.Item className="d-flex justify-content-between align-items-center">
                                            Meeting with daron to review the intake form <span className="badge bg-danger">Low</span>
                                        </ListGroup.Item>
                                        <ListGroup.Item className="d-flex justify-content-between align-items-center">
                                            Check uikings theme and give customer support <span className="badge bg-secondary">Medium</span>
                                        </ListGroup.Item>
                                        <ListGroup.Item className="d-flex justify-content-between align-items-center">
                                            Start making a presentation <span className="badge bg-success">High</span>
                                        </ListGroup.Item>
                                    </ListGroup>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ListBadgeExample />} height={222} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={4} xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="List with Checkboxes"
                                description="Use Bootstrap’s checkboxes within list group items and customize as needed."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ListGroup>
                                        <ListGroup.Item>
                                            <input className="form-check-input me-1" type="checkbox" value="" /> Declined Payment
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <input className="form-check-input me-1" type="checkbox" value="" defaultChecked /> Delivery Error
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <input className="form-check-input me-1" type="checkbox" value="" defaultChecked />  Wrong Amount
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <input className="form-check-input me-1" type="checkbox" value="" /> Wrong Address
                                        </ListGroup.Item>
                                        <ListGroup.Item className="list-group-item">
                                            <input className="form-check-input me-1" type="checkbox" value="" /> Wrong UX/UI Solution
                                        </ListGroup.Item>
                                    </ListGroup>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ListCheckboxsExample />} height={200} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={4} xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="List with Radios"
                                description="Use Bootstrap’s radios within list group items and customize as needed. "
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ListGroup>
                                        <ListGroup.Item>
                                            <input className="form-check-input fs-md mt-0 align-middle me-1" name="exampleRadios" type="radio" value="" /> Declined Payment
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <input className="form-check-input fs-md mt-0 align-middle me-1" name="exampleRadios" type="radio" value="" />  Delivery Error
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <input className="form-check-input fs-md mt-0 align-middle me-1" name="exampleRadios" type="radio" value="" /> Wrong Amount
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <input className="form-check-input fs-md mt-0 align-middle me-1" name="exampleRadios" type="radio" value="" />  Wrong Address
                                        </ListGroup.Item>
                                        <ListGroup.Item>
                                            <input className="form-check-input fs-md mt-0 align-middle me-1" name="exampleRadios" type="radio" value="" defaultChecked /> Wrong UX/UI Solution
                                        </ListGroup.Item>
                                    </ListGroup>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ListRadiosExample />} height={200} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default BadgesCheckboxRadio