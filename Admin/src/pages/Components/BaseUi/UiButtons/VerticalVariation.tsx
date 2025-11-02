import React from "react";
import { Card, Col, Row, Tab, Button, Dropdown, ButtonGroup } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { VerticalVariationExample,FocusRinExample } from "../UiButtons/ButtonsCode";
import { Link } from "react-router-dom";

const VerticalVariation = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Vertical Variation"
                                description="Make a set of buttons appear <code>vertically</code> stacked .Split button dropdowns are not supported here."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="row gy-3">
                                        <div className="col-auto">
                                            <ButtonGroup aria-label="Button group with nested dropdown">
                                                <Button variant="primary">1</Button>
                                                <Button variant="primary">2</Button>
                                                <Dropdown bsPrefix="btn-group">
                                                    <Dropdown.Toggle id="btnGroupDrop1" variant="primary" data-bs-toggle="dropdown" aria-expanded="false">
                                                        Dropdown </Dropdown.Toggle>
                                                    <Dropdown.Menu as="ul" aria-labelledby="btnGroupDrop1">
                                                        <li><Dropdown.Item href="#">Dropdown link</Dropdown.Item></li>
                                                        <li><Dropdown.Item href="#">Dropdown link</Dropdown.Item></li>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </ButtonGroup>
                                        </div>
                                        <div className="col-auto">
                                            <ButtonGroup vertical role="group" aria-label="Vertical button group">
                                                <Button variant="light">Button</Button>
                                                <Dropdown>
                                                    <Dropdown.Toggle id="btnGroupDrop1" variant="light">
                                                        Dropdown </Dropdown.Toggle>
                                                    <Dropdown.Menu as="ul" className="dropdown-menu" aria-labelledby="btnGroupVerticalDrop1">
                                                        <li><Dropdown.Item href="#">Dropdown link</Dropdown.Item></li>
                                                        <li><Dropdown.Item href="#">Dropdown link</Dropdown.Item></li>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                                <Button variant='light'>Button</Button>
                                                <Button variant='light'>Button</Button>
                                            </ButtonGroup>
                                        </div>
                                        <div className="col-auto">
                                            <ButtonGroup vertical aria-label="Vertical radio toggle button group">
                                                <input type="radio" className="btn-check" name="vbtn" id="vbtn-radio1" defaultChecked defaultValue=''/>
                                                <Button as='label' variant="outline-secondary" htmlFor="vbtn-radio1">Radio 1</Button>
                                                <input type="radio" className="btn-check" name="vbtn" id="vbtn-radio2" defaultValue=''/>
                                                <Button as='label' variant="outline-secondary" htmlFor="vbtn-radio2">Radio 2</Button>
                                                <input type="radio" className="btn-check" name="vbtn" id="vbtn-radio3" defaultValue=''/>
                                                <Button as='label' variant="outline-secondary" htmlFor="vbtn-radio3">Radio 3</Button>
                                            </ButtonGroup>
                                        </div>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<VerticalVariationExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Focus Ring"
                                description="Click directly on the link below to see the focus ring in action, or into the example below and then press <kbd>Tab</kbd>."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex gap-3">
                                        <Link to="#!"
                                            className="d-inline-flex focus-ring py-1 px-2 text-decoration-none border rounded-2">
                                            Focus ring
                                        </Link>

                                        <Link to="#!"
                                            className="d-inline-flex focus-ring-primary focus-ring py-1 px-2 text-decoration-none border rounded-2">
                                            Custom focus ring
                                        </Link>

                                        <Link to="#!"
                                            className="d-inline-flex focus-ring py-1 px-2 text-decoration-none border rounded-2">
                                            Blurry offset focus ring
                                        </Link>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<FocusRinExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>

        </React.Fragment >
    );
}

export default VerticalVariation;