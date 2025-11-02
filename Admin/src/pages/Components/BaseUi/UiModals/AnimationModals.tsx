import React, { useState } from 'react';
import { Button, Card, Col, Modal, Row, Tab } from 'react-bootstrap';
import { AnimationModalExample } from './UiModalCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const AnimationModals = () => {
    const [modal_animationRight, setmodal_animationRight] = useState<boolean>(false);
    const tog_animationRight = () => setmodal_animationRight(!modal_animationRight)

    const [modal_animationLeft, setmodal_animationLeft] = useState<boolean>(false);
    const tog_animationLeft = () => setmodal_animationLeft(!modal_animationLeft)

    const [modal_animationUp, setmodal_animationUp] = useState<boolean>(false);
    const tog_animationUp = () => setmodal_animationUp(!modal_animationUp)

    const [modal_animationFlip, setmodal_animationFlip] = useState<boolean>(false);
    const tog_animationFlip = () => setmodal_animationFlip(!modal_animationFlip)

    const [modal_animationZoom, setmodal_animationZoom] = useState<boolean>(false);
    const tog_animationZoom = () => setmodal_animationZoom(!modal_animationZoom)
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Animation Modals"
                                description="Use <code>fadeInRight</code>, <code>fadeInLeft</code>, <code>fadeInUp</code>, <code>flip</code>, or <code>zoomIn</code> class to modal class to set different modal with animation effect respectively."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="live-preview">
                                        <div>
                                            <div className="hstack gap-2 flex-wrap">
                                                <Button variant="primary" onClick={() => tog_animationRight()}>Fade In Right Modal</Button>
                                                <Button variant="primary" onClick={() => tog_animationLeft()} >Fade In Left Modal</Button>
                                                <Button variant="primary" onClick={() => tog_animationUp()} >Fade In Up Modal</Button>
                                                <Button variant="primary" onClick={() => tog_animationFlip()} >Flip Modal</Button>
                                                <Button variant="primary" onClick={() => tog_animationZoom()} >Zoom In Modal</Button>
                                            </div>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AnimationModalExample />} height={220} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>

            {/* Animation Modals */}

            {/* RightSide Animation */}
            <Modal id="fadeInRightModal" show={modal_animationRight} onHide={() => { tog_animationRight(); }} className="fadeInRight" centered >
                <Modal.Header id="fadeInRightModalLabel" closeButton>
                    <Modal.Title>  Modal Heading</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5 className="fs-lg">
                        Overflowing text to show scroll behavior
                    </h5>
                    <p className="text-muted">One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections.</p>
                    <p className="text-muted">The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. "What's happened to me?" he thought.</p>
                </Modal.Body>
                <div className="modal-footer">
                    <Button variant="light" onClick={() => { tog_animationRight(); }}>
                        Close
                    </Button>
                    <Button variant="primary"> Save Changes </Button>
                </div>
            </Modal>

            {/* LeftSide Animation */}
            <Modal id="fadeInleftModal" show={modal_animationLeft} onHide={() => { tog_animationLeft(); }} className="fadeInLeft" centered >
                <Modal.Header id="fadeInleftModalLabel" closeButton>
                    <Modal.Title>  Modal Heading </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5 className="fs-lg">
                        Overflowing text to show scroll behavior
                    </h5>
                    <p className="text-muted">One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections.</p>
                    <p className="text-muted">The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. "What's happened to me?" he thought.</p>
                </Modal.Body>
                <div className="modal-footer">
                    <Button variant="light" onClick={() => { tog_animationLeft(); }}> Close </Button>
                    <Button variant="primary" > Save Changes </Button>
                </div>
            </Modal>

            {/* UpSide Animation */}
            <Modal id="fadeInUpModal" show={modal_animationUp} onHide={() => { tog_animationUp(); }} className="fadeInUp" centered >
                <Modal.Header closeButton id="fadeInUpModalLabel">
                    <Modal.Title>  Modal Heading </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5 className="fs-lg">
                        Overflowing text to show scroll behavior
                    </h5>
                    <p className="text-muted">One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections.</p>
                    <p className="text-muted">The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. "What's happened to me?" he thought.</p>
                </Modal.Body>
                <div className="modal-footer">
                    <Button variant="light" onClick={() => { tog_animationUp(); }}> Close </Button>
                    <Button variant="primary" > Save Changes </Button>
                </div>
            </Modal>

            {/* Flip Animation */}
            <Modal id="flipModal" show={modal_animationFlip} onHide={() => { tog_animationFlip(); }} className="flip" centered >
                <Modal.Header closeButton id="flipModalLabel">
                    <Modal.Title>  Modal Heading </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5 className="fs-lg">
                        Overflowing text to show scroll behavior
                    </h5>
                    <p className="text-muted">One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections.</p>
                    <p className="text-muted">The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. "What's happened to me?" he thought.</p>
                </Modal.Body>
                <div className="modal-footer">
                    <Button variant="light" onClick={() => { tog_animationFlip(); }}> Close </Button>
                    <Button variant="primary" > Save Changes </Button>
                </div>
            </Modal>

            {/* ZoomIn Animation */}
            <Modal id="flipModal" show={modal_animationZoom} onHide={() => { tog_animationZoom(); }} className="zoomIn" centered >
                <Modal.Header closeButton id="flipModalLabel">
                    <Modal.Title>  Modal Heading </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5 className="fs-lg">
                        Overflowing text to show scroll behavior
                    </h5>
                    <p className="text-muted">One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections.</p>
                    <p className="text-muted">The bedding was hardly able to cover it and seemed ready to slide off any moment. His many legs, pitifully thin compared with the size of the rest of him, waved about helplessly as he looked. "What's happened to me?" he thought.</p>
                </Modal.Body>
                <div className="modal-footer">
                    <Button variant="light" onClick={() => { tog_animationZoom(); }}> Close </Button>
                    <Button variant="primary" > Save Changes </Button>
                </div>
            </Modal>

        </React.Fragment>
    )
}

export default AnimationModals