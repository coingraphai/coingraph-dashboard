import React, { useState } from 'react';
import { Button, Card, Col, Form, Modal, Row, Tab } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { GridsModalExample, StaticBackdropModalExample } from './UiModalCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const GridsStatic = () => {

    const [modalGrid, setModalGrid] = useState<boolean>(false);
    const togGrid = () => setModalGrid(!modalGrid)
    const [modalBackdrop, setModalBackdrop] = useState<boolean>(false);
    const togBackdrop = () => setModalBackdrop(!modalBackdrop);

    const [password, setPassword] = useState<number>(451326546);

    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Grids in Modals"
                                description='Use <code>container-fluid</code> class within the modal-body to utilize the Bootstrap grid system within a modal by nesting.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="live-preview">
                                        <Button variant="primary" onClick={togGrid}>
                                            Launch Demo Modal
                                        </Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<GridsModalExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Static Backdrop Modal"
                                description='Use <code>data-bs-backdrop="static"</code> to modal not to close when clicking outside the modal.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="live-preview">
                                        <div>
                                            <Button variant="primary" onClick={togBackdrop}>
                                                Static Backdrop Modal
                                            </Button>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<StaticBackdropModalExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>

            {/* Grids in Modals */}
            <Modal show={modalGrid} onHide={togGrid}  >
                <Modal.Header closeButton>
                    <Modal.Title className="fw-bold">Grid Modals</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form action="#">
                        <Row className="g-3">
                            <Col xxl={6}>
                                <div>
                                    <Form.Label htmlFor="firstName">First Name</Form.Label>
                                    <Form.Control type="text" id="firstName" placeholder="Enter firstname" />
                                </div>
                            </Col>
                            <Col xxl={6}>
                                <div>
                                    <Form.Label htmlFor="lastName">Last Name</Form.Label>
                                    <Form.Control type="text" id="lastName" placeholder="Enter lastname" />
                                </div>
                            </Col>
                            <Col lg={12}>
                                <Form.Label>Gender</Form.Label>
                                <div>
                                    <div className="form-check form-check-inline">
                                        <Form.Check.Input type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1" />
                                        <Form.Check.Label htmlFor="inlineRadio1">Male</Form.Check.Label>
                                    </div>
                                    <div className="form-check form-check-inline">
                                        <Form.Check.Input type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option2" />
                                        <Form.Check.Label htmlFor="inlineRadio2">Female</Form.Check.Label>
                                    </div>
                                    <div className="form-check form-check-inline">
                                        <Form.Check.Input type="radio" name="inlineRadioOptions" id="inlineRadio3" value="option3" />
                                        <Form.Check.Label htmlFor="inlineRadio3">Others</Form.Check.Label>
                                    </div>
                                </div>
                            </Col>
                            <Col xxl={6}>
                                <Form.Label htmlFor="emailInput">Email</Form.Label>
                                <Form.Control type="email" id="emailInput" placeholder="Enter your email" />
                            </Col>
                            <Col xxl={6}>
                                <Form.Label htmlFor="passwordInput">Password</Form.Label>
                                <Form.Control type="password" id="passwordInput" value={password} onChange={(e: any) => setPassword(e.target.value)} />
                            </Col>
                            <Col lg={12}>
                                <div className="hstack gap-2 justify-content-end">
                                    <Button variant="light" onClick={togGrid}>Close</Button>
                                    <Button variant="primary" >Submit</Button>
                                </div>
                            </Col>
                        </Row>
                    </form>
                </Modal.Body>
            </Modal>

            {/* Static Backdrop Modal */}
            <Modal show={modalBackdrop} onHide={togBackdrop} backdrop={'static'} id="staticBackdrop" centered            >
                <Modal.Body className="text-center p-5">
                    <i className="ph ph-confetti display-5 text-success"></i>
                    <div className="mt-4">
                        <h4 className="mb-3">You've made it!</h4>
                        <p className="text-muted mb-4"> The transfer was not successfully received by us. the email of the recipient wasn't correct.</p>
                        <div className="hstack gap-2 justify-content-center">
                            <Link to="#" className="btn btn-link link-danger fw-medium" onClick={togBackdrop}><i className="ri-close-line me-1 align-middle"></i> Close</Link>
                            <Link to="#" className="btn btn-success" onClick={togBackdrop}>Completed</Link>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>


        </React.Fragment>
    )
}

export default GridsStatic;