import React, { useState } from "react";
import { Card, Col, Row, Tab, Button, Collapse } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { CollapseExample } from "./AccordionsCode";

const SimpleCollapseTab = () => {
    const [open, setOpen] = useState<boolean>(true);
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Collapse Example"
                                description='You can use a link with the <code>href</code> attribute, or a button with the <code>data-bs-target</code> attribute. In both cases, the <code>aria-expanded</code> is required.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="hstack gap-2 flex-wrap mb-3">
                                        <Button as="a" variant="primary" href="#collapseExample" aria-expanded={open} onClick={() => setOpen(!open)}>
                                            Link with href
                                        </Button>
                                        <Button variant="primary" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
                                            Button with data-bs-target
                                        </Button>
                                    </div>
                                    <Collapse in={open}>
                                        <Card className="mb-0">
                                            <Card.Body>
                                                When designing, the goal is to draw someone’s attention and portray to them what you’re trying to say. You can make a big statement by using little tricks, like this one. Use contrasting fonts. you can use a bold sanserif font with a cursive.
                                            </Card.Body>
                                        </Card>
                                    </Collapse>
                                </Tab.Pane>
                                <Tab.Pane id="collapseExampleCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CollapseExample />} height={265} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default SimpleCollapseTab;