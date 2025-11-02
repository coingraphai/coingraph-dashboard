import React, { useState } from 'react'
import { Button, Card, Col, Form, Image, Nav, Row, Tab } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logoDark from 'assets/images/logo-dark.png'
import logoLight from 'assets/images/logo-light.png'

const ProgressArrow = () => {
    const [activeArrowTab, setactiveArrowTab] = useState(1);
    return (
        <React.Fragment>
            <Row>
                <Col xl={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Arrow Nav Steps</h4>
                        </Card.Header>
                        <Card.Body className="form-steps">
                            <Form action="#" onSubmit={(e: any) => e.preventDefault()}>
                                <Tab.Container activeKey={activeArrowTab}>

                                    <Link className="navbar-brand d-block text-center pt-3 pb-4 mb-1" to="/#">
                                        <Image src={logoDark} className="card-logo mx-auto card-logo-dark" alt="logo dark" height="22" />
                                        <Image src={logoLight} className="card-logo mx-auto card-logo-light" alt="logo light" height="22" />
                                    </Link>

                                    <div className="step-arrow-nav mb-4">

                                        <Nav as="ul" variant="pills" className="custom-nav nav-justified">
                                            <Nav.Item as="li">
                                                <Nav.Link as="button" eventKey="1" onClick={() => setactiveArrowTab(1)}>General</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li">
                                                <Nav.Link as="button" eventKey="2" onClick={() => setactiveArrowTab(2)}>Description</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li">
                                                <Nav.Link as="button" eventKey="3" onClick={() => setactiveArrowTab(3)}>Finish</Nav.Link>
                                            </Nav.Item>
                                        </Nav>
                                    </div>

                                    <Tab.Content>
                                        <Tab.Pane eventKey="1">
                                            <div>
                                                <Row>
                                                    <Col lg={6}>
                                                        <div className="mb-3">
                                                            <Form.Label htmlFor="steparrow-gen-info-email-input">Email</Form.Label>
                                                            <Form.Control type="text" id="steparrow-gen-info-email-input" placeholder="Enter Email" />
                                                        </div>
                                                    </Col>
                                                    <Col lg={6}>
                                                        <div className="mb-3">
                                                            <Form.Label htmlFor="steparrow-gen-info-username-input">User Name</Form.Label>
                                                            <Form.Control type="text" id="steparrow-gen-info-username-input" placeholder="Enter User Name" />
                                                        </div>
                                                    </Col>
                                                </Row>
                                                <div className="mb-3">
                                                    <Form.Label htmlFor="steparrow-gen-info-password-input">Password</Form.Label>
                                                    <Form.Control type="password" id="steparrow-gen-info-password-input" placeholder="Enter Password" autoComplete='off' />
                                                </div>
                                                <div>
                                                    <Form.Label htmlFor="steparrow-gen-info-confirm-password-input">Confirm Password</Form.Label>
                                                    <Form.Control type="password" id="steparrow-gen-info-confirm-password-input" placeholder="Enter Confirm Password" autoComplete='off' />
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-start gap-3 mt-4">
                                                <Button variant='success' className="btn-label right ms-auto nexttab nexttab" onClick={() => setactiveArrowTab(2)}><i className="ri-arrow-right-line label-icon align-middle fs-16 ms-2"></i>Submit</Button>
                                            </div>
                                        </Tab.Pane>

                                        <Tab.Pane eventKey="2">
                                            <div>
                                                <div className="mb-3">
                                                    <Form.Label htmlFor="formFile">Upload Image</Form.Label>
                                                    <Form.Control type="file" id="formFile" />
                                                </div>
                                                <div>
                                                    <Form.Label htmlFor="des-info-description-input">Description</Form.Label>
                                                    <textarea className="form-control" placeholder="Enter Description" id="des-info-description-input" rows={3}></textarea>
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-start gap-3 mt-4">
                                                <Button variant='light' className="btn-label previestab" onClick={() => setactiveArrowTab(1)}><i className="ri-arrow-left-line label-icon align-middle fs-16 me-2"></i> Back to General</Button>
                                                <Button variant='success' className="btn-label right ms-auto nexttab nexttab" onClick={() => setactiveArrowTab(3)}><i className="ri-arrow-right-line label-icon align-middle fs-16 ms-2"></i>Submit</Button>
                                            </div>
                                        </Tab.Pane>
                                        <Tab.Pane eventKey="3">
                                            <div className="text-center">

                                                <div className="avatar-md mt-5 mb-4 mx-auto">
                                                    <div className="avatar-title bg-light text-success display-4 rounded-circle">
                                                        <i className="ri-checkbox-circle-fill"></i>
                                                    </div>
                                                </div>
                                                <h5>Well Done !</h5>
                                                <p className="text-muted">You have Successfully Signed Up</p>
                                            </div>
                                        </Tab.Pane>
                                    </Tab.Content>
                                </Tab.Container>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default ProgressArrow