import React, { useState } from 'react';
import { Card, Col, Image, Row, Toast, Form, Tab } from 'react-bootstrap';
import { ToastPlacementExample } from './UiNotificationCode';
import logosm from "assets/images/logo-sm.png";
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const ToastPlacement = () => {
    const [toast11, setToast11] = useState<boolean>(true);
    const [position, setPosition] = useState<any>();
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Toast Placement"
                                description="Various example of <code>toast placement</code>."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <Form>
                                            <div className="mb-3">
                                                <select className="form-select mt-2" onChange={(e) => setPosition(e.currentTarget.value)}>
                                                    <option value="">Select a position...</option>
                                                    <option value="top-0 start-0">Top left</option>
                                                    <option value="top-0 start-50 translate-middle-x">Top center</option>
                                                    <option value="top-0 end-0">Top right</option>
                                                    <option value="top-50 start-0 translate-middle-y">Middle left</option>
                                                    <option value="top-50 start-50 translate-middle">Middle center</option>
                                                    <option value="top-50 end-0 translate-middle-y">Middle right</option>
                                                    <option value="bottom-0 start-0">Bottom left</option>
                                                    <option value="bottom-0 start-50 translate-middle-x">Bottom center</option>
                                                    <option value="bottom-0 end-0">Bottom right</option>
                                                </select>
                                            </div>
                                        </Form>
                                        <div aria-live="polite" aria-atomic="true" className="bd-example bg-light " style={{ height: "300px" }} >
                                            <div className={"toast-container  p-3 " + position} id="toastPlacement">
                                                <Toast show={toast11} onClose={() => setToast11(!toast11)}>
                                                    <Toast.Header>
                                                        <Image src={logosm} className="rounded me-2" alt="..." height="20" />
                                                        <strong className="me-auto">Judia</strong>
                                                        <small>11 mins ago</small>
                                                    </Toast.Header>
                                                    <div className="toast-body">
                                                        Hello, world! This is a toast message.
                                                    </div>
                                                </Toast>
                                            </div>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ToastPlacementExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default ToastPlacement