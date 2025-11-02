import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Dropdown, Form, FormControl, InputGroup, Row, Tab } from 'react-bootstrap'
import { ButtonWithDropdownCode } from './BasicElementCode'

const ButtonWithDropdown = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Buttons with dropdowns"
                                description="You can use a button with the dropdown toggle to set the file input group."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="g-3">
                                        <Col lg={6}>
                                            <InputGroup>
                                                <Dropdown>
                                                    <Dropdown.Toggle variant="primary">
                                                        Dropdown
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#" active> Action</Dropdown.Item>
                                                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                                                        <Dropdown.Item href="#">Something else here</Dropdown.Item>
                                                        <Dropdown.Divider />
                                                        <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                                <FormControl type="text" aria-label="Text input with dropdown button" />
                                            </InputGroup>
                                        </Col>
                                        <Col lg={6}>
                                            <InputGroup>
                                                <input type="text" className="form-control" aria-label="Text input with dropdown button" />
                                                <Dropdown>
                                                    <Dropdown.Toggle variant="success">
                                                        Dropdown
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#" active> Action</Dropdown.Item>
                                                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                                                        <Dropdown.Item href="#">Something else here</Dropdown.Item>
                                                        <Dropdown.Divider />
                                                        <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </InputGroup>
                                        </Col>
                                        <Col lg={12}>
                                            <InputGroup>
                                                <Dropdown>
                                                    <Dropdown.Toggle variant="outline-secondary">
                                                        Dropdown
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#" active> Action</Dropdown.Item>
                                                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                                                        <Dropdown.Item href="#">Something else here</Dropdown.Item>
                                                        <Dropdown.Divider />
                                                        <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                                <Form.Control type="text" className="form-control" aria-label="Text input with 2 dropdown buttons" />
                                                <Dropdown>
                                                    <Dropdown.Toggle variant="outline-secondary">
                                                        Dropdown
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#" active> Action</Dropdown.Item>
                                                        <Dropdown.Item href="#">Another action</Dropdown.Item>
                                                        <Dropdown.Item href="#">Something else here</Dropdown.Item>
                                                        <Dropdown.Divider />
                                                        <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </InputGroup>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ButtonWithDropdownCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default ButtonWithDropdown