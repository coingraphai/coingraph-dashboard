import React from "react";
import { Card, Col, Row, Tab, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { RoundedButtonsExample } from "../UiButtons/ButtonsCode";

const ButtonsRounded = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Rounded Buttons"
                                description="Use the <code>rounded-pill </code>class to make a rounded button."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant='primary' className="rounded-pill">Primary</Button>
                                        <Button variant='secondary' className="rounded-pill">Secondary</Button>
                                        <Button variant='success' className="rounded-pill">Success</Button>
                                        <Button variant='info' className="rounded-pill">Info</Button>
                                        <Button variant='warning' className="rounded-pill">Warning</Button>
                                        <Button variant='danger' className="rounded-pill">Danger</Button>
                                        <Button variant='dark' className="rounded-pill">Dark</Button>
                                        <Button variant='light' className="rounded-pill">Light</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<RoundedButtonsExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default ButtonsRounded;