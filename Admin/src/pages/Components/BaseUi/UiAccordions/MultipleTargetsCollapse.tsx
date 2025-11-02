import React, { useState } from "react";
import { Card, Col, Row, Tab, Collapse, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { MultipleTargets } from "./AccordionsCode";

const MultipleTargetsCollapse = () => {
    const [multiCollapseExample1, setMultiCollapseExample1] = useState<boolean>(true);
    const [multiCollapseExample2, setMultiCollapseExample2] = useState<boolean>(true);

    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Multiple Targets Collapse"
                                description={`A <code>&lt;button&gt;</code> or <code>&lt;a&gt;</code> can show and hide multiple elements by referencing them with a selector in its href or data-bs-target attribute. Multiple <code>&lt;button&gt;</code> or <code>&lt;a&gt;</code> can show and hide an element if they each reference it with their href or data-bs-target attribute.`}
                            />

                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="hstack gap-2 flex-wrap mb-3">
                                        <a className="btn btn-primary" href="#multiCollapseExample1" onClick={() => setMultiCollapseExample1(!multiCollapseExample1)}>Toggle First Element</a>
                                        <Button variant="primary" onClick={() => setMultiCollapseExample2(!multiCollapseExample2)}>Toggle Second Element</Button>
                                        <Button variant="primary" onClick={() => { setMultiCollapseExample1(!multiCollapseExample1); setMultiCollapseExample2(!multiCollapseExample2) }}>Toggle Both Elements</Button>
                                    </div>
                                    <Row>
                                        <div className="col">
                                            <Collapse className="multi-collapse" in={multiCollapseExample1}>
                                                <div id="multiCollapseExample1">
                                                    <Card className="card-body mb-0">
                                                        Some placeholder content for the first collapse component of this multi-collapse example. This panel is hidden by default but revealed when the user activates the relevant trigger.
                                                    </Card>
                                                </div>
                                            </Collapse>
                                        </div>
                                        <div className="col">
                                            <Collapse className="multi-collapse" in={multiCollapseExample2}>
                                                <div id="multiCollapseExample2">
                                                    <Card className="card-body mb-0">
                                                        Some placeholder content for the second collapse component of this multi-collapse example. This panel is hidden by default but revealed when the user activates the relevant trigger.
                                                    </Card>
                                                </div>
                                            </Collapse>
                                        </div>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane id="multipleTargetsCollapseCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<MultipleTargets />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default MultipleTargetsCollapse;