import React from "react";
import { Card, Col, Row, Tab, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { ButtonsToggleStatusExample, ButtonsGridExample } from "../UiButtons/ButtonsCode";

const ButtonsToggleStatus = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Buttons Toggle Status"
                                description='Use <code>data-bs-toggle="button"</code> to toggle a button’s active state.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant="primary" type="button" data-bs-toggle="button" aria-pressed="false">
                                            Single toggle
                                        </Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ButtonsToggleStatusExample />} height={102} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Buttons Grid"
                                description='Use <code>d-grid</code> class to create a full-width block button.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-grid gap-2">
                                        <Button variant="subtle-primary" type="button">Button</Button>
                                        <Button variant="subtle-primary" type="button">Button</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ButtonsGridExample />} height={102} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    );
}

export default ButtonsToggleStatus;