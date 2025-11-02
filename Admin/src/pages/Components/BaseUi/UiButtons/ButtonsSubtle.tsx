import React from "react";
import { Card, Col, Row, Tab, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { SubtleButtonsExample , GhostButtonsExample} from "../UiButtons/ButtonsCode";

const ButtonsSubtle = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Subtle Buttons"
                                description="Use <code>btn-subtle-</code> class with the below-mentioned variation to create a button with the subtle background."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant="subtle-primary">Primary</Button>
                                        <Button variant="subtle-secondary">Secondary</Button>
                                        <Button variant="subtle-success">Success</Button>
                                        <Button variant="subtle-info">Info</Button>
                                        <Button variant="subtle-warning">Warning</Button>
                                        <Button variant="subtle-danger">Danger</Button>
                                        <Button variant="subtle-dark">Dark</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SubtleButtonsExample />} height={240} />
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
                                title="Ghost Buttons"
                                description="Use <code>btn-ghost-</code> class with the below-mentioned variation to create a button with the transparent background."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant="ghost-primary">Primary</Button>
                                        <Button variant="ghost-secondary">Secondary</Button>
                                        <Button variant="ghost-success">Success</Button>
                                        <Button variant="ghost-info">Info</Button>
                                        <Button variant="ghost-warning">Warning</Button>
                                        <Button variant="ghost-danger">Danger</Button>
                                        <Button variant="ghost-dark">Dark</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<GhostButtonsExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default ButtonsSubtle;