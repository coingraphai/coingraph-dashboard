import React, { useState } from 'react';
import { Card, Col, Image, Row, Toast, Tab } from 'react-bootstrap';
import { BootstrapToastsExample } from './UiNotificationCode';

import logosm from "assets/images/logo-sm.png"
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const BootstrapToasts = () => {
    const [toast1, setToast1] = useState<boolean>(true);
    const [toast2, setToast2] = useState<boolean>(true);
    const [toast3, setToast3] = useState<boolean>(true);
    const [toast4, setToast4] = useState<boolean>(true);
    const [toast5, setToast5] = useState<boolean>(true);
    const [toast6, setToast6] = useState<boolean>(true);

    const togglesetToast1 = () => setToast1(!setToast1);
    const togglesetToast2 = () => setToast2(!setToast2);
    const togglesetToast3 = () => setToast3(!setToast3);
    const togglesetToast4 = () => setToast4(!setToast4);
    const togglesetToast5 = () => setToast5(!setToast5);
    const togglesetToast6 = () => setToast6(!setToast6);

    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Bootstrap Toasts"
                                description=""
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <Row className="g-3">
                                            <Col xxl={6}>
                                                <h5 className="fs-md mb-3">Default Toast</h5>
                                                <p className="text-muted">Use <code>toast</code> class to set a default toast.</p>
                                                <Toast className="fade" show={toast1} onClose={togglesetToast1}>
                                                    <Toast.Header>
                                                        <Image src={logosm} className="rounded me-2" alt="..." height="20" />
                                                        <span className="fw-semibold me-auto">Judia</span>
                                                        <small>06 mins ago</small>
                                                    </Toast.Header>
                                                    <Toast.Body>
                                                        Hello, world! This is a toast message.
                                                    </Toast.Body>
                                                </Toast>

                                                <div className="mt-4">
                                                    <h5 className="fs-md">Translucent</h5>
                                                    <p className="text-muted">Toasts are slightly translucent, too, so they blend over whatever they might appear over.</p>
                                                    <div className="p-3 bg-light">
                                                        <Toast className="fade" show={toast2} onClose={togglesetToast2}>
                                                            <Toast.Header>
                                                                <Image src={logosm} className="rounded me-2" alt="..." height="20" />
                                                                <span className="fw-semibold me-auto">Judia</span>
                                                                <small>11 mins ago</small>
                                                            </Toast.Header>
                                                            <Toast.Body>
                                                                Hello, world! This is a toast message.
                                                            </Toast.Body>
                                                        </Toast>
                                                    </div>
                                                </div>
                                            </Col>

                                            <Col xxl={6}>
                                                <div>
                                                    <h5 className="fs-md">Stacking</h5>
                                                    <p className="text-muted">When you have multiple toasts, we default to vertically stacking them in a readable manner.</p>

                                                    <div className="p-3 bg-light">
                                                        <Toast className="fade" show={toast3} onClose={togglesetToast3}>
                                                            <Toast.Header>
                                                                <Image src={logosm} className="rounded me-2" alt="..." height="20" />
                                                                <span className="fw-semibold me-auto">Judia</span>
                                                                <small>Just now</small>
                                                            </Toast.Header>
                                                            <Toast.Body>
                                                                See? Just like this.
                                                            </Toast.Body>
                                                        </Toast>

                                                        <Toast className="fade" show={toast4} onClose={togglesetToast4}>
                                                            <Toast.Header>
                                                                <Image src={logosm} className="rounded me-2" alt="..." height="20" />
                                                                <span className="fw-semibold me-auto">Judia</span>
                                                                <small>2 seconds ago</small>
                                                            </Toast.Header>
                                                            <Toast.Body>
                                                                Heads up, toasts will stack automatically
                                                            </Toast.Body>
                                                        </Toast>
                                                    </div>
                                                </div>
                                            </Col>
                                        </Row>

                                        <div className="mt-5">
                                            <h5 className="fs-md">Placement</h5>
                                            <Row className="g-3">
                                                <Col xxl={6}>
                                                    <div>
                                                        <p className="text-muted">Place toasts with custom CSS as you need them.
                                                            The top right
                                                            is often used
                                                            for notifications, as is the top middle. If you’re only ever
                                                            going to show one toast
                                                            at a time, put
                                                            the positioning styles right on the <code>.toast</code>.</p>

                                                        <div className="bg-light" aria-live="polite" aria-atomic="true" style={{ position: "relative", minHeight: "200px" }}>
                                                            <Toast className="fade" show={toast5} onClose={togglesetToast5} style={{ position: "absolute", top: "16px", right: "16px" }}>
                                                                <Toast.Header>
                                                                    <Image src={logosm} className="rounded me-2" alt="..." height="20" />
                                                                    <span className="fw-semibold me-auto">Judia</span>
                                                                    <small>06 mins ago</small>
                                                                </Toast.Header>
                                                                <Toast.Body>
                                                                    Hello, world! This is a toast message.
                                                                </Toast.Body>
                                                            </Toast>
                                                        </div>
                                                    </div>
                                                </Col>

                                                <Col xxl={6}>
                                                    <div>
                                                        <p className="text-muted">You can also get fancy with flexbox utilities
                                                            to align toasts horizontally and/or vertically.</p>

                                                        <div aria-live="polite" aria-atomic="true" className="bg-light d-flex justify-content-center align-items-center" style={{ height: "200px" }}>
                                                            <Toast className="fade" show={toast6} onClose={togglesetToast6}>
                                                                <Toast.Header>
                                                                    <Image src={logosm} className="rounded me-2" alt="..." height="20" />
                                                                    <span className="fw-semibold me-auto">Judia</span>
                                                                    <small>11 mins ago</small>
                                                                </Toast.Header>
                                                                <Toast.Body>
                                                                    Hello, world! This is a toast message.
                                                                </Toast.Body>
                                                            </Toast>
                                                        </div>
                                                    </div>
                                                </Col>
                                            </Row>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<BootstrapToastsExample />} height={300} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default BootstrapToasts