import React, { useState } from "react";
import { Card, Col, Row, Tab, Collapse } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { InlineandBlockElementCollapse } from "./AccordionsCode";

const InlineBlockElementCollapse = () => {
    const [collapseblock, setCollapseblock] = useState<boolean>(true);
    const [collapseinline, setCollapseinline] = useState<boolean>(true);
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Inline & Block Element Collapse"
                                description='Inline element collapse takes all horizontal space hence you can activate the collapse within by clicking on full-width horizontal space. Block element collapse can be activated by clicking on collapse toggle only.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="mb-3">
                                        <h6 className="text-primary" aria-controls="collapseblock" onClick={() => setCollapseblock(!collapseblock)}>
                                            <code>&lt;h6&gt;</code> Inline Element Collapse
                                        </h6>
                                        <span role="button" className="text-primary fw-medium" aria-expanded={collapseinline} aria-controls="collapseinline" onClick={() => setCollapseinline(!collapseinline)}>
                                            <code>&lt;span&gt;</code> Block Element Collapse
                                        </span>
                                    </div>
                                    <Row className="g-2">
                                        <div className="col-auto">
                                            <Collapse dimension="width" in={collapseblock}>
                                                <div id="collapseblock">
                                                    <Card className="card-body mb-0" style={{ width: "300px" }}>
                                                        A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring heart.
                                                    </Card>
                                                </div>
                                            </Collapse>
                                        </div>
                                        <div className="col-auto">
                                            <Collapse dimension="width" in={collapseinline}>
                                                <div id="collapseinline">
                                                    <Card className="card-body mb-0" style={{ width: "300px" }}>
                                                        When you have created a new account schedule and set up the rows, you must set up columns.
                                                    </Card>
                                                </div>
                                            </Collapse>
                                        </div>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane id="collapseWithIconCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<InlineandBlockElementCollapse />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>

        </React.Fragment>
    );
}

export default InlineBlockElementCollapse;