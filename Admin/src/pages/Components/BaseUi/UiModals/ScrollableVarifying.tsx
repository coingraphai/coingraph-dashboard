import React, { useState } from 'react';
import { Button, Card, Col, Form, Modal, Row, Tab } from 'react-bootstrap';
import { ScrollableModalExample, VaryingModalExample } from './UiModalCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const ScrollableVarifying = () => {
    const [modalScroll, setModalScroll] = useState<boolean>(false);
    const togScroll = () => setModalScroll(!modalScroll)

    const [modalVarying1, setModalVarying1] = useState<boolean>(false);
    const togVarying1 = () => setModalVarying1(!modalVarying1)

    const [modalVarying2, setModalVarying2] = useState<boolean>(false);
    const togVarying2 = () => setModalVarying2(!modalVarying2)

    const [modalVarying3, setmodalVarying3] = useState<boolean>(false);
    const togVarying3 = () => setmodalVarying3(!modalVarying3);

    const [name, setName] = useState<string>('Mary');
    // const [newName, setNewName] = useState<string>('Jennifer');
    const [newName1, setNewName1] = useState<string>('Roderick');
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Scrollable Modal"
                                description="Use<code> modal-dialog-scrollable</code> class to create a modal scrollable."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="live-preview">
                                        <div>
                                            <Button variant="primary" onClick={togScroll}>Scrollable Modal</Button>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ScrollableModalExample />} height={120} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Varying Modal Content"
                                description="Use <code>event.relatedTarget</code> and HTML <code>data-bs-*</code> attributes to vary the contents of the modal depending on which button was clicked."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                        <div className="live-preview">
                                            <div>
                                                <div className="hstack gap-2 flex-wrap">
                                                    <Button variant="primary" onClick={togVarying1}>Open Modal for Mary</Button>
                                                    <Button variant="primary" onClick={togVarying2}>Open Modal for Jennifer</Button>
                                                    <Button variant="primary" onClick={togVarying3}>Open Modal for Roderick</Button>
                                                </div>
                                            </div>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<VaryingModalExample />} height={200} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>

            {/* Scrollable Modal  */}
            <Modal show={modalScroll} onHide={togScroll} scrollable={true} id="exampleModalScrollable" >
                <Modal.Header closeButton>
                    <Modal.Title id="exampleModalScrollableTitle">Scrollable Modal</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <h6 className="fs-16">Give your text a good structure</h6>
                    <div className="d-flex">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2">
                            <p className="text-muted mb-0">Raw denim you probably haven't heard of them jean shorts Austin.
                                Nesciunt tofu stumptown aliqua, retro synth master cleanse.</p>
                        </div>
                    </div>
                    <div className="d-flex mt-2">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2 ">
                            <p className="text-muted mb-0">Too much or too little spacing, as in the example below, can make things unpleasant for the reader. The goal is to make your text as comfortable to read as possible. </p>
                        </div>
                    </div>
                    <div className="d-flex mt-2">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2 ">
                            <p className="text-muted mb-0">In some designs, you might adjust your tracking to create a certain artistic effect. It can also help you fix fonts that are poorly spaced to begin with.</p>
                        </div>
                    </div>
                    <div className="d-flex mt-2">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2 ">
                            <p className="text-muted mb-0">For that very reason, I went on a quest and spoke to many different professional graphic designers and asked them what graphic design tips they live.</p>
                        </div>
                    </div>
                    <div className="d-flex mt-2">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2 ">
                            <p className="text-muted mb-0">You've probably heard that opposites attract. The same is true for fonts. Don't be afraid to combine font styles that are different but complementary, like sans serif with serif, short with tall, or decorative with simple. Qui photo booth letterpress, commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR.</p>
                        </div>
                    </div>
                    <div className="d-flex mt-2">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2 ">
                            <p className="text-muted mb-0">For that very reason, I went on a quest and spoke to many different professional graphic designers and asked them what graphic design tips they live.</p>
                        </div>
                    </div>
                    <h6 className="fs-lg my-3">Graphic Design</h6>
                    <div className="d-flex mt-2">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2 ">
                            <p className="text-muted mb-0">Opposites attract, and that’s a fact. It’s in our nature to be interested in the unusual, and that’s why using contrasting colors in Graphic Design is a must. It’s eye-catching, it makes a statement, it’s impressive graphic design. Increase or decrease the letter spacing depending.</p>
                        </div>
                    </div>
                    <div className="d-flex mt-2">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2 ">
                            <p className="text-muted mb-0">Trust fund seitan letterpress, keytar raw denim keffiyeh etsy art party before they sold out master cleanse gluten-free squid scenester freegan cosby sweater.</p>
                        </div>
                    </div>
                    <div className="d-flex mt-2">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2 ">
                            <p className="text-muted mb-0">Just like in the image where we talked about using multiple fonts, you can see that the background in this graphic design is blurred. Whenever you put text on top of an image, it’s important that your viewers can understand.</p>
                        </div>
                    </div>
                    <div className="d-flex mt-2">
                        <div className="flex-shrink-0">
                            <i className="ri-checkbox-circle-fill text-success"></i>
                        </div>
                        <div className="flex-grow-1 ms-2 ">
                            <p className="text-muted mb-0">Keytar raw denim keffiyeh etsy art party before they sold out master cleanse gluten-free squid scenester freegan cosby sweater.</p>
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="light" onClick={() => setModalScroll(false)} > Close </Button>
                    <Button variant="primary"> Save changes </Button>
                </Modal.Footer>
            </Modal>

            {/* modal for Mary */}
            <Modal show={modalVarying1} onHide={togVarying1} id="exampleModal">
                <Modal.Header id="exampleModalLabel" closeButton>
                    <Modal.Title> New message to Mary </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form>
                        <div className="mb-3">
                            <label htmlFor="customer-name" className="col-form-label">Customer Name:</label>
                            <Form.Control type="text" id="customer-name" value={name} onChange={(e: any) => setName(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="message-text" className="col-form-label">Message:</label>
                            <textarea className="form-control" id="message-text" rows={4}></textarea>
                        </div>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={() => setModalVarying1(false)} >  Back </Button>
                    <Button variant="primary">  Send message </Button>
                </Modal.Footer>
            </Modal>

            {/* modal for Jennifer */}
            <Modal show={modalVarying2} onHide={togVarying2}>
                <Modal.Header closeButton>
                    <Modal.Title> New message to Jennifer </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form>
                        <div className="mb-3">
                            <label htmlFor="customer-name" className="col-form-label">Customer Name:</label>
                            <Form.Control type="text" id="customer-name" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="message-text" className="col-form-label">Message:</label>
                            <textarea className="form-control" id="message-text" rows={4}></textarea>
                        </div>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={() => setModalVarying2(false)}>Back</Button>
                    <Button variant="primary"> Send message </Button>
                </Modal.Footer>
            </Modal>

            {/* modal for Roderick */}
            <Modal show={modalVarying3} onHide={togVarying3} >
                <Modal.Header closeButton>
                    <Modal.Title> New message to Roderick</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form>
                        <div className="mb-3">
                            <label htmlFor="customer-name" className="col-form-label">Customer Name:</label>
                            <Form.Control type="text" id="customer-name" value={newName1} onChange={(e: any) => setNewName1(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="message-text" className="col-form-label">Message:</label>
                            <textarea className="form-control" id="message-text" rows={4}></textarea>
                        </div>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={() => setmodalVarying3(false)}>Back</Button>
                    <Button variant="primary"> Send message </Button>
                </Modal.Footer>
            </Modal>
        </React.Fragment>
    )
}

export default ScrollableVarifying