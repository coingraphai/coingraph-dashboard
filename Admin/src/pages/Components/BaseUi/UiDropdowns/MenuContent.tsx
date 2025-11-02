import React from 'react';
import { Card, Col, Dropdown, Row, Button, Form, Tab } from 'react-bootstrap';
import { MenuContentDropdownExample } from './UiDropdownCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const MenuContent = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Menu Content"
                                description="Example of dropdown menu containing
                                <code>Headers, Text and Forms</code> content."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Dropdown>
                                            <Dropdown.Toggle variant="primary">
                                                Header </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Header className="noti-title">
                                                    <h5 className="fs-xs text-muted text-truncate mb-0">Welcome Jessie!</h5>
                                                </Dropdown.Header>
                                                <Dropdown.Item href="#">Action</Dropdown.Item>
                                                <Dropdown.Item href="#">Another action</Dropdown.Item>
                                                <Dropdown.Item href="#">Something else here</Dropdown.Item>
                                                <Dropdown.Divider />
                                                <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown>
                                            <Dropdown.Toggle variant="success">
                                                Text </Dropdown.Toggle>

                                            <Dropdown.Menu className="dropdown-menu-md p-3">
                                                <p>
                                                    Some example text that's free-flowing within the dropdown menu.
                                                </p>
                                                <p className="mb-0">
                                                    And this is more example text.
                                                </p>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown>
                                            <Dropdown.Toggle variant="light">
                                                Forms </Dropdown.Toggle>

                                            <Dropdown.Menu className="dropdown-menu-md p-4">
                                                <Form>
                                                    <div className="mb-2">
                                                        <Form.Label htmlFor="exampleDropdownFormEmail">Email address</Form.Label>
                                                        <Form.Control type="email" className="form-control" id="exampleDropdownFormEmail" placeholder="email@example.com" />
                                                    </div>
                                                    <div className="mb-2">
                                                        <Form.Label htmlFor="exampleDropdownFormPassword">Password</Form.Label>
                                                        <Form.Control type="password" className="form-control" id="exampleDropdownFormPassword" placeholder="Password" />
                                                    </div>
                                                    <div className="mb-2">
                                                        <div className="form-check">
                                                            <Form.Check type="checkbox" id="rememberdropdownCheck" />
                                                            <Form.Label className="form-check-label" htmlFor="rememberdropdownCheck">Remember me</Form.Label>
                                                        </div>
                                                    </div>
                                                    <Button type="submit" onClick={(e) => e.preventDefault()} variant="primary">Sign in</Button>
                                                </Form>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<MenuContentDropdownExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default MenuContent;