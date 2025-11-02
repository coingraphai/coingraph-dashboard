import React from "react";
import { Card, Col, Row, Tab, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { ButtonsSizesExample, ButtonsWidthExample, TagButtonsExample } from "../UiButtons/ButtonsCode";

const ButtonsSizes = () => {
    return (
        <React.Fragment>
            <Row>
                <Col lg={12}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Buttons Sizes"
                                description="Use <code>btn-lg</code> class to create a large size button and <code>btn-sm</code> class to create a small size button."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap align-items-center gap-2">
                                        <Button size='lg' variant='primary'>Large button</Button>
                                        <Button size='lg' variant='light'>Large button</Button>

                                        <Button size='sm' variant='primary'>Small button</Button>
                                        <Button size='sm' variant='light'>Small button</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ButtonsSizesExample />} height={200} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>

            <Row>
                <Col lg={12}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Buttons Width"
                                description="Use <code>w-xs,w-sm,w-md,w-lg</code> class to make different sized buttons respectively."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant='primary' className="w-xs">Xs</Button>
                                        <Button variant='danger' className="w-sm">Small</Button>
                                        <Button variant='warning' className="w-md">Medium</Button>
                                        <Button variant='success' className="w-lg">Large</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ButtonsWidthExample />} height={150} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>

            <Row>
                <Col lg={12}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Buttons Tag"
                                description="Use <code>btn</code> class with different HTML elements. (though some browsers may apply a slightly different rendering)"
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button as="a" className="btn btn-primary" href="#" role="button">Link</Button>
                                        <Button variant='success' value="Submit" type="submit">Button</Button>
                                        <Button as='input' variant='info' type="button" value="Input" />
                                        <Button as='input' variant='danger' type="submit" value="Submit" />
                                        <Button as='input' variant='warning' type="reset" value="Reset" />
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TagButtonsExample />} height={150} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    );
}

export default ButtonsSizes;