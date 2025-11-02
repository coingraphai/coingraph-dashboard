import React from "react";
import { Card, Col, Row, Tab, Accordion } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { AccordionswithIcons } from "./AccordionsCode";

const AccordionIcons = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Accordions with Icons"
                                description="Use <code>custom-accordionwithicon</code> class to show custom icon at accordion."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane id="iconWithAccordionPreview" eventKey="Preview">
                                    <Accordion className="custom-accordionwithicon accordion-secondary" id="accordionWithicon" defaultActiveKey="0">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header as="h2" id="accordionwithiconExample1"> <i className="ri-global-line me-2"></i>  How Does Age Verification Work?</Accordion.Header>
                                            <Accordion.Body>
                                                Increase or decrease the letter spacing depending on the situation and try, try again until it looks right, and each assumenda labore aes Homo nostrud organic, assumenda labore aesthetic magna elements, buttons, everything.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="1">
                                            <Accordion.Header as="h2" id="accordionwithiconExample2">
                                                <i className="ri-user-location-line me-2"></i> How Does Link Tracking Work?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="2">
                                            <Accordion.Header as="h2" id="accordionwithiconExample3">
                                                <i className="ri-pen-nib-line me-2"></i> How Do I Set Up the Drip Feature?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer lacinia. Nam pretium turpis et arcu arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis aliquam ultrices mauris.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>
                                </Tab.Pane>
                                <Tab.Pane id="iconWithAccordionCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AccordionswithIcons />} height={330} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AccordionIcons;