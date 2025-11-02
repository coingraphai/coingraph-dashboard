import React from "react";
import { Card, Col, Row, Tab, Accordion } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { NestingAccordions } from "./AccordionsCode";


const AccordionsNesting = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Nesting Accordions"
                                description="Use <code>nesting-accordion</code> class to create a nesting accordion."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane id="nestingAccordionPreview" eventKey="Preview">
                                    <Accordion className="custom-accordionwithicon accordion-border-box" id="accordionnesting" defaultActiveKey="0">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header as="h2" id="accordionnestingExample1">
                                                How Do I Add Contacts/Subscribers?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                This opt in method is perfect for those looking to integrate a different software such Shopify or Hubspot with Slicktext. For example, upon cashing out online, a subscriber may submit to have their mobile number to receive marketing messages. The API will pass this information from said software over to Slicktext via API integration.
                                                <Accordion defaultActiveKey='1' className="nesting2-accordion custom-accordionwithicon accordion-border-box mt-3" id="accordionnesting2">
                                                    <Accordion.Item eventKey='1'>
                                                        <Accordion.Header id="accordionnesting2Example1">
                                                            How Do I Search For Contacts?
                                                        </Accordion.Header>
                                                        <Accordion.Body>
                                                            When you are in need of finding a specific subscriber, you will want to use the help of SlickText's search navigation tool, located under the Contacts tab of your Slicktext account. Once here, you will have options to sort by, filter, and search your contacts.
                                                            <Accordion className="nesting4-accordion custom-accordionwithicon accordion-border-box mt-3" id='accordionnesting4'>
                                                                <Accordion.Item eventKey='2'>
                                                                    <Accordion.Header id="accordionnesting4Example2">
                                                                        How do I reset my digital tide watch ?
                                                                    </Accordion.Header>
                                                                    <Accordion.Body id="accor_nesting4Examplecollapse2">
                                                                        Opting out a subscriber will allow SlickText to maintain the history of the subscriber as it pertains to the textword you are opting them out of. If this user was to text to join again, the initial text they are met with will be a "welcome back" message instead of the auto reply.
                                                                    </Accordion.Body>
                                                                </Accordion.Item>
                                                            </Accordion>
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                    <Accordion.Item eventKey='3'>
                                                        <Accordion.Header>
                                                            How Do I Delete a Contact From My List?
                                                        </Accordion.Header>
                                                        <Accordion.Body>
                                                            Opting out a subscriber will allow SlickText to maintain the history of the subscriber as it pertains to the textword you are opting them out of. If this user was to text to join again, the initial text they are met with will be a &quot;welcome back&quot; message instead of the auto reply.
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="4">
                                            <Accordion.Header as="h2" id="accordionnestingExample2">
                                                How Does Personalization Work?
                                            </Accordion.Header>
                                            <Accordion.Body id="accor_nestingExamplecollapse2">
                                                Personalization allows you to provide a personal touch to your outbound text marketing campaigns. SlickText uses merge tags as placeholders that are replaced with contact-specific information when a text message is sent. These merge tags may also be known as personalization fields.
                                                <Accordion className="nesting3-accordion custom-accordionwithicon accordion-border-box mt-3" id="accordionnesting3">
                                                    <Accordion.Item eventKey='5'>
                                                        <Accordion.Header>
                                                            Howe does temperature impact my watch?
                                                        </Accordion.Header>
                                                        <Accordion.Body id="accor_nesting3Examplecollapse2">
                                                            Opting out a subscriber will allow SlickText to maintain the history of the subscriber as it pertains to the textword you are opting them out of. If this user was to text to join again, the initial text they are met with will be a "welcome back" message instead of the auto reply.
                                                        </Accordion.Body>
                                                    </Accordion.Item>
                                                </Accordion>
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="6">
                                            <Accordion.Header as="h2" id="accordionnestingExample3">
                                                What Happens When I Run Out of Messages?
                                            </Accordion.Header>
                                            <Accordion.Body id='accor_nestingExamplecollapse3'>
                                                When you run out of messages, you will not be able to send any outbound campaigns. This would include any scheduled messages, drip campaigns, and birthday messages. However, we will continue to deliver your auto-reply messages to allow your subscriber list to continue to grow.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>
                                </Tab.Pane>
                                <Tab.Pane id="plusIconWithAccordionCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<NestingAccordions />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AccordionsNesting;