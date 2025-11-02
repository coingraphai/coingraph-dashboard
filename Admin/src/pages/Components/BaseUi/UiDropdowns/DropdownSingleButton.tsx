import React from "react";
import { Card, Col, Tab, Dropdown } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { SingleButtonDropdownExample } from "./UiDropdownCode";

const DropdownSingleButton = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Col xxl={12}>
                    <Card>
                        <AccordionsHeader
                            title="Single Button Dropdown"
                            description={`Use <code>btn</code> class at to create a dropdown toggle with &lt;button&gt; element.`}
                        />
                        <Tab.Content as={Card.Body}>
                            <Tab.Pane eventKey="Preview">
                                <div className="d-flex flex-wrap gap-3">
                                    <Dropdown>
                                        <Dropdown.Toggle variant="secondary" type="button" id="dropdownMenuButton1">
                                            Dropdown button </Dropdown.Toggle>
                                        <Dropdown.Menu aria-labelledby="dropdownMenuButton1">
                                            <Dropdown.Item href="#">Action</Dropdown.Item>
                                            <Dropdown.Item href="#">Another action</Dropdown.Item>
                                            <Dropdown.Item href="#">Something else here</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>

                                    <Dropdown>
                                        <Dropdown.Toggle as="a" href="#" className="btn btn-secondary">
                                            Dropdown link </Dropdown.Toggle>
                                        <Dropdown.Menu>
                                            <Dropdown.Item href="#">Action</Dropdown.Item>
                                            <Dropdown.Item href="#">Another action</Dropdown.Item>
                                            <Dropdown.Item href="#">Something else here</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </div>
                            </Tab.Pane>
                            <Tab.Pane eventKey="HTML">
                                <AccordionsCode accordionscodes={<SingleButtonDropdownExample />} height={310} />
                            </Tab.Pane>
                        </Tab.Content>
                    </Card>
                </Col>
            </Tab.Container>
        </React.Fragment>
    );
}

export default DropdownSingleButton;