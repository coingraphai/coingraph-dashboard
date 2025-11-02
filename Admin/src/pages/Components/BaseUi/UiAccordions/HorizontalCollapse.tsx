import React, { useState } from "react";
import { Card, Col, Row, Tab, Button, Collapse } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { HorizontalCollapse } from "./AccordionsCode";

const HorizontalCollapseTab = () => {
    const [horizontal, setHorizontal] = useState<boolean>(true);
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Horizontal Collapse"
                                description='Use the <code>collapse-horizontal</code> class to transition the <code>width</code> instead of <code>height</code> and set a <code>width</code> on the immediate child element for horizontal collapse.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="mb-3">
                                        <Button
                                            variant="primary"
                                            onClick={() => setHorizontal(!horizontal)}
                                            aria-controls="collapseWidthExample"
                                            aria-expanded={horizontal}
                                        >
                                            Toggle Width Collapse
                                        </Button>
                                    </div>
                                    <div>
                                        <Collapse in={horizontal} dimension="width">
                                            <div id="collapseWidthExample">
                                                <Card className="card-body mb-0" style={{ width: '300px' }}>
                                                    This is some placeholder content for a horizontal collapse. It's hidden by default and shown when triggered.
                                                </Card>
                                            </div>
                                        </Collapse>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane id="collapseExampleCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<HorizontalCollapse />} height={265} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default HorizontalCollapseTab;