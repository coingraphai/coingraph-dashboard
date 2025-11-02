import React from "react";
import { Card, Col, Row, Tab, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { DefaultButtonsExample, OutlineButtonsExample } from "../UiButtons/ButtonsCode";


const DefaultButtons = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Default Buttons"
                                description="Use the<code> btn</code> class to show the default button style."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant='primary'>Primary</Button>
                                        <Button variant='secondary'>Secondary</Button>
                                        <Button variant='success'>Success</Button>
                                        <Button variant='info'>Info</Button>
                                        <Button variant='warning'>Warning</Button>
                                        <Button variant='danger'>Danger</Button>
                                        <Button variant='dark'>Dark</Button>
                                        <Button variant='link'>Link</Button>
                                        <Button variant='light'>Light</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DefaultButtonsExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Outline Buttons"
                                description="Use <code>btn-outline-</code> class with the below-mentioned variation to create a button with the outline."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <p className="text-muted"></p>
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant='outline-primary'>Primary</Button>
                                        <Button variant='outline-secondary'>Secondary</Button>
                                        <Button variant='outline-success'>Success</Button>
                                        <Button variant='outline-info'>Info</Button>
                                        <Button variant='outline-warning'>Warning</Button>
                                        <Button variant='outline-danger'>Danger</Button>
                                        <Button variant='outline-dark'>Dark</Button>
                                        <Button variant='outline-light'>Light</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<OutlineButtonsExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default DefaultButtons;