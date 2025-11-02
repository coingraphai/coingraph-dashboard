import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Button, Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { FloatinLabelCode } from './FormLayoutCode'

const FloatingLabels = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Floating Labels"
                                description="Use <code>form-floating</code> class to enable floating labels with Bootstrap’s textual form fields."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Form action="#">
                                <Row className="g-3">
                                    <Col lg={6}>
                                        <div className="form-floating">
                                            <Form.Control type="text" id="firstnamefloatingInput" placeholder="Enter your firstname" />
                                            <label htmlFor="firstnamefloatingInput">First Name</label>
                                        </div>
                                    </Col>
                                    <Col lg={6}>
                                        <div className="form-floating">
                                            <Form.Control type="text" id="lastnamefloatingInput" placeholder="Enter your Lastname" />
                                            <label htmlFor="lastnamefloatingInput">Last Name</label>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="form-floating">
                                            <Form.Control type="email" id="emailfloatingInput" placeholder="Enter your email" />
                                            <label htmlFor="emailfloatingInput">Email Address</label>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="form-floating">
                                            <Form.Control type="password" id="passwordfloatingInput" placeholder="Enter your password"autoComplete='off' />
                                            <label htmlFor="passwordfloatingInput">Password</label>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="form-floating">
                                            <Form.Control type="password" id="passwordfloatingInput1" placeholder="Confirm password" autoComplete='off'/>
                                            <label htmlFor="passwordfloatingInput1">Confirm Password</label>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="form-floating">
                                            <Form.Control type="text" id="cityfloatingInput" placeholder="Enter your city" />
                                            <label htmlFor="cityfloatingInput">City</label>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="form-floating">
                                            <Form.Select id="floatingSelect" aria-label="Floating label select example">
                                                <option defaultValue="">Choose...</option>
                                                <option value="1">USA</option>
                                                <option value="2">Brazil</option>
                                                <option value="3">France</option>
                                                <option value="4">Germany</option>
                                            </Form.Select>
                                            <label htmlFor="floatingSelect">Country</label>
                                        </div>
                                    </Col>
                                    <Col lg={4}>
                                        <div className="form-floating">
                                            <Form.Control type="number" id="zipfloatingInput" placeholder="Enter your zipcode" />
                                            <label htmlFor="zipfloatingInput">Zipcode</label>
                                        </div>
                                    </Col>
                                    <Col lg={12}>
                                        <div className="text-end">
                                            <Button type="button" variant="primary">Submit</Button>
                                        </div>
                                    </Col>
                                </Row>
                            </Form>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<FloatinLabelCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default FloatingLabels