import React, { useState } from 'react';
import { Button, Card, Col, Modal, Row, Tab } from 'react-bootstrap';
import { DefaultModalExample, CenteredModalExample } from './UiModalCode';
import { Link } from 'react-router-dom';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const DefaultVertical = () => {

    const [modalStandard, setModalStandard] = useState<boolean>(false);
    const togStandard = () => setModalStandard(!modalStandard);

    const [modalCenter, setModalCenter] = useState<boolean>(false);
    const togCenter = () => setModalCenter(!modalCenter)
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Default Modal"
                                description="Use <code>modal-dialog</code> class to show default modal."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="live-preview">
                                        <Button variant="primary" onClick={togStandard}>Standard Modal</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DefaultModalExample />} height={120} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Vertically Centered Modal"
                                description="Use <code>modal-dialog-centered</code> class to show vertically center the modal."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="live-preview">
                                        <div>
                                            <Button variant="primary" onClick={togCenter}>Center Modal</Button>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CenteredModalExample />} height={120} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>

            {/* Default Modal */}
            <Modal id="myModal" show={modalStandard} onHide={togStandard}>
                <Modal.Header closeButton>
                    <Modal.Title className="fs-18" id="myModalLabel">Modal Heading</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5 className="fs-base">
                        Overflowing text to show scroll behavior
                    </h5>
                    <p className="text-muted">One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections.</p>
                    <p className="text-muted">The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. "What's happened to me?" he thought.</p>
                    <p className="text-muted">It wasn't a dream. His room, a proper human room although a little too small, lay peacefully between its four familiar walls.</p>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={togStandard}>Close</Button>
                    <Button color="primary"  > Save Changes</Button>
                </Modal.Footer>
            </Modal>

            {/* Vertically Centered */}
            <Modal show={modalCenter} onHide={togCenter} centered>
                <Modal.Body className="text-center p-5">
                    <i className="bi bi-exclamation-triangle text-warning display-5"></i>
                    <div className="mt-4">
                        <h4 className="mb-3">Oops something went wrong!</h4>
                        <p className="text-muted mb-4"> The transfer was not successfully received by us. the email of the recipient wasn't correct.</p>
                        <div className="hstack gap-2 justify-content-center">
                            <Button variant="light" onClick={togCenter}>Close</Button>
                            <Link to="#" className="btn btn-danger">Try Again</Link>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </React.Fragment>
    )
}

export default DefaultVertical;