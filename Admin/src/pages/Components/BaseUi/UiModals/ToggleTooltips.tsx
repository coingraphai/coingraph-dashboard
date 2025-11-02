import React, { useState } from 'react';
import { Button, Card, Col, Row, Modal, Tab, OverlayTrigger, Tooltip, Popover } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { TogglebetweenExample, TooltipModalExample } from './UiModalCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const ToggleTooltips = () => {
    const [modalTogFirst, setModalTogFirst] = useState<boolean>(false);
    const togTogFirst = () => setModalTogFirst(!modalTogFirst)
    const [modalTogSecond, setModalTogSecond] = useState<boolean>(false);
    const togTogSecond = () => setModalTogSecond(!modalTogSecond)
    const [modalTooltip, setModalTooltip] = useState<boolean>(false);
    const togTooltip = () => setModalTooltip(!modalTooltip)

    const closefirst = () => {
        setModalTogFirst(false)
    }
    const openSecond = () => {
        setModalTogSecond(true)
    }
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Toggle Between Modal"
                                description="Toggle between multiple modals with some clever placement of the <code>data-bs-target</code> and <code>data-bs-toggle</code> attributes. Please note multiple modals cannot be open at the same time. this method simply toggles between two separate modals."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="live-preview">
                                        <div>
                                            <Button variant="primary" onClick={togTogFirst}>Open First Modal</Button>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TogglebetweenExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Tooltips and Popovers"
                                description={`<a href="https://getbootstrap.com/docs/5.1/components/tooltips/">Tooltips</a> and <a href="https://getbootstrap.com/docs/5.1/components/popovers/">Popovers</a> can be placed within modals as needed.When modals are closed, any tooltips and popovers within are also automatically dismissed.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="live-preview">

                                        <Button variant="primary" onClick={togTooltip}>
                                            Launch Demo Modal
                                        </Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TooltipModalExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>

            {/* Toggle Between Modal */}

            <Modal show={modalTogFirst} onHide={closefirst} id="firstmodal" centered>
                <Modal.Body className="text-center p-5">
                    <i className="bi bi-exclamation-triangle text-warning display-5"></i>
                    <div className="mt-4 pt-4">
                        <h4>Uh oh, something went wrong!</h4>
                        <p className="text-muted"> The transfer was not successfully received by us. the email of the recipient wasn't correct.</p>
                        <Button variant="warning" onClick={() => { openSecond(); closefirst(); }}>
                            Continue
                        </Button>
                    </div>
                </Modal.Body>
            </Modal>

            <Modal show={modalTogSecond} onHide={togTogSecond} id="secondmodal" centered>
                <Modal.Body className="text-center p-5">
                    <i className="bi bi-people text-primary display-5"></i>
                    <div className="mt-4 pt-3">
                        <h3 className="mb-3">Follow-Up Email</h3>
                        <p className="text-muted mb-4">Hide this modal and show the first with the button below Automatically Send your invitees a follow -Up email.</p>
                        <div className="hstack gap-2 justify-content-center">
                            <Button variant="subtle-danger" onClick={togTogFirst}>
                                Back to First
                            </Button>
                            <Button variant="light" onClick={togTogSecond}>Close</Button>
                        </div>
                    </div>
                </Modal.Body>

            </Modal>

            {/* Tooltips and Popovers */}
            <Modal show={modalTooltip} onHide={togTooltip}>
                <Modal.Header closeButton>
                    <Modal.Title>Tooltips and Popovers Modal</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h5 className="fs-17">Popover in a Modal</h5>
                    <p className="text-muted">You only need to know a little to make a big <OverlayTrigger trigger="click" placement="right" overlay={<Popover id="popover-positioned-right"> <Popover.Header as="h3">"Popover on Click"</Popover.Header> <Popover.Body> Vivamus sagittis lacus vel augue laoreet rutrum faucibus. </Popover.Body> </Popover>}>
                    <Link to="#" className="popover-test fw-medium text-decoration-underline link-success" id="UncontrolledPopover">
                        Popover on Click
                    </Link></OverlayTrigger> you do every day. So let's get started. First, some common types of fonts and what you need to know about them triggers a popover on click.</p>

                    <h5 className="fs-17">Tooltips in a Modal</h5>
                    <p className="text-muted">Opposites attract, and that’s a fact. It’s in our <OverlayTrigger placement='top' overlay={<Tooltip id="tooltip-top"> graphic design </Tooltip>}>
                        <Link to="#" className="tooltip-test text-decoration-underline fw-medium" id="UncontrolledTooltip1">
                            graphic design
                        </Link>
                    </OverlayTrigger> to be interested in the unusual, and that’s why using <OverlayTrigger placement='top' overlay={<Tooltip id="tooltip-top"> design </Tooltip>}>
                            <Link to="#" className="tooltip-test text-decoration-underline" id="UncontrolledTooltip2">
                                design
                            </Link>
                        </OverlayTrigger> contrasting colors in Graphic Design is a must.</p>
                </Modal.Body>
                <Modal.Footer>
                    <div className="mx-auto">
                        <Link to="#" className="btn btn-link fw-medium">Read More <i className="ri-arrow-right-line ms-1 align-middle"></i></Link>
                    </div>
                </Modal.Footer>
            </Modal>

        </React.Fragment>
    )
}

export default ToggleTooltips




