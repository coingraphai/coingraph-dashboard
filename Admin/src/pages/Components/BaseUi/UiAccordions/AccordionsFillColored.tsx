import React from "react";
import { Card, Col, Row, Tab, Accordion } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "./Accordion";
import { IonsFillColored } from "./AccordionsCode";

const AccordionsFillColores = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Accordions Fill Colored"
                                description="Use <code>accordion-fill-</code> class with modifier class to the color accordion."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview" id="fillColoredAccordionPreview">
                                    <Row>
                                        <Col xxl={6}>
                                            <Accordion className="custom-accordionwithicon accordion-fill-success" id="accordionFill" defaultActiveKey="0">
                                                <Accordion.Item eventKey="0">
                                                    <Accordion.Header as="h2" id="accordionFillExample1">
                                                        What are webhooks?
                                                    </Accordion.Header>
                                                    <Accordion.Body id="accor_fill1">
                                                        Webhooks allow you to gather real time data on key interactions that happen with your Slick Text account. Simply provide us with a url where you'd like the data to be sent, choose which events you'd like to be informed of, and click save.
                                                    </Accordion.Body>
                                                </Accordion.Item>
                                                <Accordion.Item eventKey="1">
                                                    <Accordion.Header as="h2" id="accordionFillExample2">
                                                        Where can I find my Textword ID?
                                                    </Accordion.Header>
                                                    <Accordion.Body id="accor_fill2">
                                                        Head over to the Textwords page. Click options on the right hand side, and then click Settings. This will redirect you to your Textword Setting page. Now, go check your url, and the textword ID will be the number after "word=". Too much or too little spacing, as in the example below.
                                                    </Accordion.Body>
                                                </Accordion.Item>
                                                <Accordion.Item eventKey="2">
                                                    <Accordion.Header as="h2" id="accordionFillExample3">
                                                        Where is your API documentation?
                                                    </Accordion.Header>
                                                    <Accordion.Body>
                                                        You always want to make sure that your fonts work well together and try to limit the number of fonts you use to three or less. Experiment and play around with the fonts that you already have in the software you’re working with reputable font websites.
                                                    </Accordion.Body>
                                                </Accordion.Item>
                                            </Accordion>
                                        </Col>

                                        <Col xxl={6}>
                                            <Accordion className="custom-accordionwithicon accordion-flush accordion-fill-secondary" id="accordionFill2" defaultActiveKey="0">
                                                <Accordion.Item eventKey="0">
                                                    <Accordion.Header as="h2" id="accordionFill2Example1">
                                                        How Does Age Verification Work?
                                                    </Accordion.Header>
                                                    <Accordion.Body id="accor_fill21">
                                                        Food truck fixie locavore, accusamus mcsweeney's marfa nulla single-origin coffee squid. Exercitation +1 labore velit, blog sartorial PBR leggings next level wes anderson artisan four loko farm-to-table craft beer twee. commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR.
                                                    </Accordion.Body>
                                                </Accordion.Item>
                                                <Accordion.Item eventKey="1">
                                                    <Accordion.Header as="h2" id="accordionFill2Example2">
                                                        What Kind of List Growth Should I Expect?
                                                    </Accordion.Header>
                                                    <Accordion.Body id="accor_fill22">
                                                        Consistency is the one thing that can take all of the different elements in your design, and tie them all together and make them work. In an awareness campaign, it is vital for people to begin put 2 and 2 together and begin to recognize your cause. Consistency piques people’s interest.
                                                    </Accordion.Body>
                                                </Accordion.Item>
                                                <Accordion.Item eventKey="2">
                                                    <Accordion.Header as="h2" id="accordionFill2Example3">
                                                        How Do I Delete a Contact From My List?
                                                    </Accordion.Header>
                                                    <Accordion.Body id="accor_fill23">
                                                        Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; In ac dui quis mi consectetuer lacinia. Nam pretium turpis et arcu arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis aliquam ultrices mauris.
                                                    </Accordion.Body>
                                                </Accordion.Item>
                                            </Accordion>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane id="fillColoredAccordionCode" eventKey="HTML">
                                    <AccordionsCode accordionscodes={<IonsFillColored />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>

        </React.Fragment>
    );
}

export default AccordionsFillColores;