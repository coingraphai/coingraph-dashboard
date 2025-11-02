import React from "react";
import { Card, Col, Row, Tab, Accordion } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { LeftIconAccordions, AccordionsBordered } from "./AccordionsCode";

const AccordionsBorderes = () => {
    return (
        <React.Fragment>
            <Row>
                {/* Left Icon Accordions */}
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Left Icon Accordions"
                                description="Use <code>lefticon-accordion</code> class to show the icon on the left side of the accordion."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane id="leftIconAccordionPreview" eventKey="Preview">
                                    <Accordion className="lefticon-accordion custom-accordionwithicon accordion-border-box" id="accordionlefticon" defaultActiveKey="0">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header as="h2" id="accordionlefticonExample1">
                                                What is User Interface Design?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua nulla assumenda shoreditch et.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="1">
                                            <Accordion.Header as="h2" id="accordionlefticonExample2">
                                                What is Digital Marketing?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="2">
                                            <Accordion.Header as="h2" id="accordionlefticonExample3">
                                                Where does it come from ?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer lacinia. Nam pretium turpis et arcu arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis aliquam ultrices mauris.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>
                                </Tab.Pane>
                                <Tab.Pane id="leftIconAccordionCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<LeftIconAccordions />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                {/* Accordions Bordered */}
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Accordions Bordered"
                                description="Use <code>custom-accordion-border</code> class to create the border at the accordion."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane id="borderedAccordionPreview" eventKey="Preview">
                                    <Accordion className="custom-accordionwithicon custom-accordion-border accordion-border-box accordion-success" id="borderedAccordionPreview-tab" defaultActiveKey="0">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header as="h2" id="accordionborderedExample1">
                                                What is User Interface Design?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua nulla assumenda shoreditch et.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="1">
                                            <Accordion.Header as="h2" id="accordionborderedExample2">
                                                What is Digital Marketing?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc, quis gravida magna mi a libero. Fusce vulputate eleifend sapien.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="2">
                                            <Accordion.Header as="h2" id="accordionborderedExample3">
                                                Where does it come from ?
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer lacinia. Nam pretium turpis et arcu arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis aliquam ultrices mauris.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>
                                </Tab.Pane>
                                <Tab.Pane id="borderedAccordionCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AccordionsBordered />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
            </Row>
        </React.Fragment>
    );
}

export default AccordionsBorderes;