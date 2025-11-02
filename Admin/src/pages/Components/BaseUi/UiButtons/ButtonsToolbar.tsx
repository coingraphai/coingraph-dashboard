import React from "react";
import { Card, Col, Row, Tab, Button, ButtonToolbar, ButtonGroup } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { ButtonsToolbarExample, GroupButtonsSizingExample } from "../UiButtons/ButtonsCode";

const ButtonsToolbar = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Buttons Toolbar"
                                description="Use <code>btn-toolbar</code> class to combine sets of button groups into more complex components."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-3">
                                        <ButtonToolbar aria-label="Toolbar with button groups">
                                            <ButtonGroup className="me-2" aria-label="First group">
                                                <Button variant='light'>1</Button>
                                                <Button variant='light'>2</Button>
                                                <Button variant='light'>3</Button>
                                                <Button variant='light'>4</Button>
                                            </ButtonGroup>
                                            <ButtonGroup className="me-2" aria-label="Second group">
                                                <Button variant="light">5</Button>
                                                <Button variant="light">6</Button>
                                                <Button variant="light">7</Button>
                                            </ButtonGroup>
                                            <ButtonGroup aria-label="Third group">
                                                <Button variant="light">8</Button>
                                            </ButtonGroup>
                                        </ButtonToolbar>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ButtonsToolbarExample />} height={200} />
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
                                title="Button Group Sizing"
                                description="Use <code>btn-group-</code> class with the below-mentioned variation to set the different sizes of button groups."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap align-items-center gap-2">
                                        <ButtonGroup size='lg' aria-label="Basic example">
                                            <Button variant="primary">Left</Button>
                                            <Button variant="primary">Middle</Button>
                                            <Button variant="primary">Right</Button>
                                        </ButtonGroup>
                                        <ButtonGroup className="mt-2" aria-label="Basic example">
                                            <Button variant="light">Left</Button>
                                            <Button variant="light">Middle</Button>
                                            <Button variant="light">Right</Button>
                                        </ButtonGroup>
                                        <ButtonGroup size='sm' className="mt-2" aria-label="Basic example">
                                            <Button variant="secondary">Left</Button>
                                            <Button variant="secondary">Middle</Button>
                                            <Button variant="secondary">Right</Button>
                                        </ButtonGroup>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<GroupButtonsSizingExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment >
    );
}

export default ButtonsToolbar;