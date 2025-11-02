import React, { useState } from 'react'
import { Button, Card, Col, Form, Image, Nav, ProgressBar, Row, Tab } from 'react-bootstrap';
import dummyUser from "assets/images/users/user-dummy-img.jpg";

const ProgressNav = () => {
    const [activeTab, setactiveTab] = useState<number>(0);

    return (
        <React.Fragment>
            <Row>
                <Col xl={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Progress Nav Steps</h4>
                        </Card.Header>
                        <Card.Body className="form-steps">
                            <Form onSubmit={(e: any) => e.preventDefault()}>
                                <Tab.Container activeKey={activeTab}>
                                    <div className="text-center pt-3 pb-4 mb-1">
                                        <h5>Signup Your Account</h5>
                                    </div>
                                    <div id="custom-progress-bar" className="progress-nav mb-4">
                                        <div>
                                            <ProgressBar now={activeTab * 50} style={{ height: "1px" }}></ProgressBar>
                                        </div>

                                        <Nav as="ul" variant="pills" className="progress-bar-tab custom-nav">
                                            <Nav.Item as="li">
                                                <Nav.Link as='button' eventKey="0" onClick={() => setactiveTab(0)} className="rounded-pill">1</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li">
                                                <Nav.Link as='button' eventKey="1" onClick={() => setactiveTab(1)} className="rounded-pill">2</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li">
                                                <Nav.Link as='button' eventKey="2" onClick={() => setactiveTab(2)} className="rounded-pill">3</Nav.Link>
                                            </Nav.Item>
                                        </Nav>
                                    </div>

                                    <Tab.Content>
                                        <Tab.Pane eventKey="0" id="pills-gen-info" role="tabpanel" aria-labelledby="pills-gen-info-tab">
                                            <div>
                                                <div className="mb-4">
                                                    <div>
                                                        <h5 className="mb-1">General Information</h5>
                                                        <p className="text-muted">Fill all Information as below</p>
                                                    </div>
                                                </div>
                                                <Row>
                                                    <Col lg={6}>
                                                        <div className="mb-3">
                                                            <Form.Label htmlFor="gen-info-email-input">Email</Form.Label>
                                                            <Form.Control type="text" id="gen-info-email-input" placeholder="Enter Email" />
                                                        </div>
                                                    </Col>
                                                    <Col lg={6}>
                                                        <div className="mb-3">
                                                            <Form.Label htmlFor="gen-info-username-input">User Name</Form.Label>
                                                            <Form.Control type="text" id="gen-info-username-input" placeholder="Enter User Name" />
                                                        </div>
                                                    </Col>
                                                </Row>
                                                <div className="mb-3">
                                                    <Form.Label htmlFor="gen-info-password-input">Password</Form.Label>
                                                    <Form.Control type="password" id="gen-info-password-input" placeholder="Enter Password" autoComplete='off' />
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-start gap-3 mt-4">
                                                <Button variant='success' className="btn-label right ms-auto nexttab nexttab" onClick={() => setactiveTab(1)}><i className="ri-arrow-right-line label-icon align-middle fs-16 ms-2"></i>Go to more info</Button>
                                            </div>
                                        </Tab.Pane>

                                        <Tab.Pane eventKey="1" id="pills-info-desc" role="tabpanel" aria-labelledby="pills-info-desc-tab">
                                            <div>
                                                <div className="text-center">
                                                    <div className="profile-user position-relative d-inline-block mx-auto mb-2">
                                                        <Image src={dummyUser} className="rounded-circle avatar-lg img-thumbnail user-profile-image" alt="user-profile-image" />
                                                    </div>
                                                    <h5 className="fs-14">Add Image</h5>

                                                </div>
                                                <div>
                                                    <Form.Label htmlFor="gen-info-description-input">Description</Form.Label>
                                                    <textarea className="form-control" placeholder="Enter Description" id="gen-info-description-input" rows={2}></textarea>
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-start gap-3 mt-4">
                                                <button className="btn btn-link text-decoration-none btn-label previestab" onClick={() => setactiveTab(0)}><i className="ri-arrow-left-line label-icon align-middle fs-16 me-2"></i> Back to General</button>
                                                <Button variant='success' className="btn-label right ms-auto nexttab nexttab" onClick={() => setactiveTab(2)}><i className="ri-arrow-right-line label-icon align-middle fs-16 ms-2"></i>Submit</Button>
                                            </div>
                                        </Tab.Pane>

                                        <Tab.Pane eventKey="2" id="pills-success">
                                            <div>
                                                <div className="text-center">

                                                    <div className="mb-4">
                                                        <div className="avatar-md mx-auto">
                                                            <div className="avatar-title bg-light text-success display-4 rounded-circle">
                                                                <i className="ri-checkbox-circle-fill"></i>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <h5>Well Done !</h5>
                                                    <p className="text-muted">You have Successfully Signed Up</p>
                                                </div>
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

export default ProgressNav