import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Button, Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { GridCode } from './FormLayoutCode'

const FormGrid = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Form Grid"
                                description="More complex forms can be built using our grid classes. Use these for form layouts that require multiple columns, varied widths, and additional alignment options. Requires the <code>$enable-grid-classes</code> Sass variable to be enabled (on by default)."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row>
                                    <Col md={6}>
                                        <div className="mb-3">
                                            <Form.Label htmlFor="firstNameinput">First Name</Form.Label>
                                            <Form.Control type="text" placeholder="Enter your firstname" id="firstNameinput" />
                                        </div>
                                    </Col>

                                    <Col md={6}>
                                        <div className="mb-3">
                                            <Form.Label htmlFor="lastNameinput">Last Name</Form.Label>
                                            <Form.Control type="text" placeholder="Enter your lastname" id="lastNameinput" />
                                        </div>
                                    </Col>

                                    <Col md={12}>
                                        <div className="mb-3">
                                            <Form.Label htmlFor="compnayNameinput">Company Name</Form.Label>
                                            <Form.Control type="text" placeholder="Enter company name" id="compnayNameinput" />
                                        </div>
                                    </Col>

                                    <Col md={6}>
                                        <div className="mb-3">
                                            <Form.Label htmlFor="phonenumberInput">Phone Number</Form.Label>
                                            <Form.Control type="tel" placeholder="+(245) 451 45123" id="phonenumberInput" />
                                        </div>
                                    </Col>

                                    <Col md={6}>
                                        <div className="mb-3">
                                            <Form.Label htmlFor="emailidInput">Email Address</Form.Label>
                                            <Form.Control type="email" placeholder="example@gamil.com" id="emailidInput" />
                                        </div>
                                    </Col>

                                    <Col md={12}>
                                        <div className="mb-3">
                                            <Form.Label htmlFor="address1ControlTextarea">Address</Form.Label>
                                            <Form.Control type="text" placeholder="Address 1" id="address1ControlTextarea" />
                                        </div>
                                    </Col>

                                    <Col md={6}>
                                        <div className="mb-3">
                                            <Form.Label htmlFor="citynameInput">City</Form.Label>
                                            <Form.Control type="email" placeholder="Enter your city" id="citynameInput" />
                                        </div>
                                    </Col>

                                    <Col md={6}>
                                        <div className="mb-3">
                                            <Form.Label htmlFor="ForminputState">State</Form.Label>
                                            <Form.Select id="ForminputState" data-choices data-choices-sorting="true">
                                                <option defaultValue="">Choose...</option>
                                                <option>...</option>
                                            </Form.Select>
                                        </div>
                                    </Col>

                                    <Col lg={12}>
                                        <div className="text-end">
                                            <Button type="submit" variant="primary">Submit</Button>
                                        </div>
                                    </Col>
                                </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<GridCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default FormGrid