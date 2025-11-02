import React from "react";
import { Card, Col, Row, Tab, Accordion } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { AccordionswithPlusIcon } from "./AccordionsCode";

const AccordionswithPlusIcons = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Accordions with Plus Icon"
                                description="Use <code>custom-accordionwithicon-plus</code> class to show plus icon at the accordion."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane id="plusIconWithAccordionPreview" eventKey="Preview">
                                    <Accordion className="custom-accordionwithicon-plus" id="accordionWithplusicon" defaultActiveKey="0">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header as="h2" id="accordionwithplusExample1">
                                                What is User Interface Design?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Big July earthquakes confound zany experimental vow. My girl wove six dozen plaid jackets before she quit. Six big devils from Japan quickly forgot how to waltz. try again until it looks right, and each assumenda labore aes Homo nostrud organic, assumenda labore aesthetic magna elements, buttons, everything.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="1">
                                            <Accordion.Header as="h2" id="accordionwithplusExample2">
                                                What is Digital Marketing?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                It makes a statement, it’s impressive graphic design. Increase or decrease the letter spacing depending on the situation and try, try again until it looks right, and each letter has the perfect spot of its own. commodo enim craft beer mlkshk aliquip jean shorts ullamco.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="2">
                                            <Accordion.Header as="h2" id="accordionwithplusExample3">
                                                Where does it come from ?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Spacing depending on the situation and try, try again until it looks right, and each. next level wes anderson artisan four loko farm-to-table craft beer twee. commodo enim craft beer mlkshk aliquip jean shorts ullamco. omo nostrud organic, assumenda labore aesthetic magna delectus. pposites attract, and that’s a fact.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>
                                </Tab.Pane>
                                <Tab.Pane id="plusIconWithAccordionCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AccordionswithPlusIcon />} height={330} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AccordionswithPlusIcons;