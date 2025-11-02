import React from "react";
import { Card, Col, Row, Tab, Button, ButtonGroup } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { CheckboxRadioButtonsExample, ButtonsGroupExample, IconGroupExample } from "../UiButtons/ButtonsCode";

const ButtonsCheckboxRadio = () => {
    return (
        <React.Fragment>
            <Row>
                <Col lg={12}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Checkbox & Radio Buttons"
                                description='Combine button-like <code>checkbox and radio</code> <a href="https://getbootstrap.com/docs/5.1/forms/checks-radios/">toggle buttons</a> into a seamless looking button group.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap align-items-center gap-2">
                                        <ButtonGroup aria-label="Basic checkbox toggle button group">

                                            <input type="checkbox" className="btn-check" id="btncheck1" defaultChecked defaultValue=''/>
                                            <Button as='label' variant='primary' className="mb-0" htmlFor="btncheck1">Checkbox 1</Button>

                                            <input type="checkbox" className="btn-check" id="btncheck2" defaultValue=''/>
                                            <Button as='label' variant='primary' className="mb-0" htmlFor="btncheck2">Checkbox 2</Button>

                                            <input type="checkbox" className="btn-check" id="btncheck3" defaultValue=''/>

                                            <Button as='label' variant='primary' className="mb-0" htmlFor="btncheck3">Checkbox 3</Button>
                                        </ButtonGroup>

                                        <ButtonGroup aria-label="Basic radio toggle button group">
                                            <input type="radio" className="btn-check" name="btnradio" id="btnradio1" defaultChecked defaultValue=''/>
                                            <Button as='label' variant='outline-secondary' className="mb-0" htmlFor="btnradio1">Radio 1</Button>

                                            <input type="radio" className="btn-check" name="btnradio" id="btnradio2" defaultValue=''/>
                                            <Button as='label' variant='outline-secondary' className="mb-0" htmlFor="btnradio2">Radio 2</Button>

                                            <input type="radio" className="btn-check" name="btnradio" id="btnradio3" defaultValue=''/>

                                            <Button as='label' variant='outline-secondary' className="mb-0" htmlFor="btnradio3">Radio 3</Button>
                                        </ButtonGroup>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CheckboxRadioButtonsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>

            <Row>
                <Col lg={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Buttons Group"
                                description='Use the <code>btn-group </code> class in the parent class to wrap a series of buttons.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col sm={6}>
                                            <ButtonGroup aria-label="Basic example">
                                                <Button variant="primary">Left</Button>
                                                <Button variant="primary">Middle</Button>
                                                <Button variant="primary">Right</Button>
                                            </ButtonGroup>
                                        </Col>
                                        <Col sm={6}>
                                            <ButtonGroup className="mt-4 mt-sm-0" aria-label="Basic example">
                                                <Button variant='light' className="btn-icon"><i className="ri-align-right"></i></Button>
                                                <Button variant='light' className="btn-icon"><i className="ri-align-center"></i></Button>
                                                <Button variant='light' className="btn-icon"><i className="ri-align-left"></i></Button>
                                            </ButtonGroup>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ButtonsGroupExample />} height={200} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
                <Col lg={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Icon Group"
                                description='Use <code>btn-icon</code> class to wrap icon in button'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col sm={6}>
                                            <div className="hstack gap-2 ">
                                                <Button variant='primary' className='btn-icon'><i className="ri-map-pin-line"></i></Button>
                                                <Button variant='danger' className='btn-icon'><i className="ri-delete-bin-5-line"></i></Button>
                                                <Button variant='success' className='btn-icon'><i className="ri-check-double-line"></i></Button>
                                                <Button variant='light' className='btn-icon'><i className="ri-brush-2-fill"></i></Button>
                                            </div>
                                        </Col>
                                        <Col sm={6}>
                                            <div className="hstack gap-2 mt-4 mt-sm-0">
                                                <Button variant='outline-primary' className='btn-icon'><i className="ri-24-hours-fill"></i></Button>
                                                <Button variant='outline-danger' className='btn-icon'><i className="ri-customer-service-2-line"></i></Button>
                                                <Button variant='outline-success' className='btn-icon'><i className="ri-mail-send-line"></i></Button>
                                                <Button variant='outline-warning' className='btn-icon'><i className="ri-menu-2-line"></i></Button>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<IconGroupExample />} height={200} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    );
}

export default ButtonsCheckboxRadio;