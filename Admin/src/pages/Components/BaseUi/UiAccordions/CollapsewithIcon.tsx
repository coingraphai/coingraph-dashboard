import React, { useState } from "react";
import { Card, Col, Row, Tab, Button, Collapse } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { CollapseIcon } from "./AccordionsCode";

const CollapsewithIcon = () => {
    const [collapseWithicon, setCollapseWithicon] = useState<boolean>(true);
    const [collapseWithicon2, setCollapseWithicon2] = useState<boolean>(false);
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Collapse with Icon"
                                description='Here is the example of collapse in which the icon is wrapped within the button collapse toggle.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="hstack gap-3 mb-3">
                                        <a className="link-success" href="#collapseWithicon" onClick={() => setCollapseWithicon(!collapseWithicon)}>
                                            <i className="ri-arrow-down-circle-line fs-lg"></i>
                                        </a>
                                        <Button variant="light" type="button" onClick={() => setCollapseWithicon2(!collapseWithicon2)}>
                                            <i className="ri-filter-2-line"></i>
                                        </Button>
                                    </div>
                                    <Collapse in={collapseWithicon}>
                                        <div id="collapseWithicon">
                                            <Card className="mb-0">
                                                <Card.Body>
                                                    If you enter text including symbols in the search criteria, the search criteria is interpreted exactly as you entered it, and the search is case sensitive as a case insensitive search that contains certain text but does also provide a lot of search criteria options.
                                                </Card.Body>
                                            </Card>
                                        </div>
                                    </Collapse>
                                    <Collapse in={collapseWithicon2}>
                                        <div id="collapseWithicon2">
                                            <Card className="mb-0 mt-3">
                                                <Card.Body>
                                                    When you want to search for data, such as customer names, addresses, or product groups, you enter criteria. In search criteria you can use all the numbers and letters that you normally use in the specific field. In addition, you can use special symbols to further filter the results.
                                                </Card.Body>
                                            </Card>
                                        </div>
                                    </Collapse>
                                </Tab.Pane>
                                <Tab.Pane id="collapseWithIconCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CollapseIcon />} height={295} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default CollapsewithIcon;