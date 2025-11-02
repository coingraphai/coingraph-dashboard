import React from "react";
import { Card, Col, Row, Tab, Accordion } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { AccordionswithoutIcons } from "./AccordionsCode";

const AccordionswithoutIcon = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Accordions without Icons"
                                description="Use <code>accordion-icon-none</code> class to remove icon at accordion."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane id="iconWithAccordionPreview" eventKey="Preview">
                                    <Accordion className="accordion-icon-none" id="accordionWithouticon" defaultActiveKey="0">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header as="h2" id="accordionwithouticonExample1">
                                                <i className="ri-global-line me-2"></i> How Does Age Verification Work?</Accordion.Header>
                                            <Accordion.Body>
                                                Each design is a new, unique piece of art birthed into this world, and while you have the opportunity to be creative and make your own style choices. For that very reason, I went on a quest and spoke to many different professional graphic designers.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="1">
                                            <Accordion.Header as="h2" id="accordionwithouticonExample2">
                                                <i className="ri-user-location-line me-2"></i> How Does Link Tracking Work?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="2">
                                            <Accordion.Header as="h2" id="accordionwithouticonExample3">
                                                <i className="ri-pen-nib-line me-2"></i> How Do I Set Up the Drip Feature?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer lacinia. Nam pretium turpis et arcu arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis aliquam ultrices mauris.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>
                                </Tab.Pane>
                                <Tab.Pane id="iconsWithoutWithAccordionCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AccordionswithoutIcons />} height={330} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AccordionswithoutIcon;