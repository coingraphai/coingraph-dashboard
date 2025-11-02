import React from "react";
import { Card, Col, Row, Tab, Accordion } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { FlushAccordionExample } from "./AccordionsCode";

const AccordionFlush = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Accordion Flush"
                                description="Use <code>accordion-flush</code> class to remove the default background-color, some borders, and some rounded corners to render accordions edge-to-edge with their parent container."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane id="flushAccordionPreview" eventKey="Preview">
                                    <Accordion className="accordion-flush" id="accordionFlushExample" defaultActiveKey="0">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header as="h2" id="flush-headingOne"> How do I set up my profile ?</Accordion.Header>
                                            <Accordion.Body>
                                                The renewal of your SlickText service happens on the anniversary of your original paid sign up date. Upgrading in the middle of your billing period will not change the billing date. Upgrading does however force an immediate, pro-rated charge to take place on your account.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="1">
                                            <Accordion.Header as="h2" id="flush-headingTwo">
                                                What can I do with my project ?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                If you had signed up on a free account with Slicktext, then upgraded to a paid plan at a later date, your bill will renew based on the date you had upgraded to a paid plan. All invoices are able to be viewed under your plan options in your SlickText account.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="2">
                                            <Accordion.Header as="h2" id="flush-headingThree">
                                                Where can I go to edit voice settings
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                No, we cannot provide this information. Opting out from a list is an anonymous, private act. This prevents further harassment. Providing this information is considered bad practice, and further communication after they opt out would be considered against compliance.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>
                                </Tab.Pane>
                                <Tab.Pane id="flushAccordionCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<FlushAccordionExample />} height={330} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AccordionFlush;