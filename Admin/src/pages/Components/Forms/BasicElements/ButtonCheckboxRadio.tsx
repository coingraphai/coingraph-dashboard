import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Button, Card, Col, Form, InputGroup, Row, Tab } from 'react-bootstrap'
import { ButtonCheckboxRadioCode } from './BasicElementCode'


const ButtonCheckboxRadio = () => {
  return (
    <React.Fragment>
        <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Buttons, Checkboxs and Radios Group"
                                description="Use any checkbox, radio, or button option within an input group’s addon instead of text. We recommend adding <code>mt-0</code> class to the <code>form-check-input</code> when there’s no visible text next to the input."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row className="g-3">
                                    <Col lg={6}>
                                        <InputGroup>
                                            <div className="input-group-text">
                                                <Form.Check className="mt-0" type="checkbox" defaultValue="" aria-label="Checkbox for following text input" />
                                            </div>
                                            <Form.Control type='checkbox' aria-label="Text input with checkbox" />
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <InputGroup>
                                            <div className="input-group-text">
                                                <Form.Check className="mt-0" type="radio" defaultValue="" aria-label="Radio button for following text input" />
                                            </div>
                                            <Form.Control type="radio" aria-label="Text input with radio button" />
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <InputGroup>
                                            <Button variant="outline-primary" id="button-addon1">Button</Button>
                                            <Form.Control type="text" placeholder="" aria-label="Example text with button addon" aria-describedby="button-addon1" />
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <InputGroup>
                                            <Form.Control type="text" aria-label="Recipient's username" aria-describedby="button-addon2" />
                                            <Button variant="outline-success" id="button-addon2">Button</Button>
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <InputGroup>
                                            <Button variant="primary">Button</Button>
                                            <Button variant="success">Button</Button>
                                            <Form.Control type="text" placeholder="" aria-label="Example text with two button addons" />
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <InputGroup>
                                            <Form.Control type="text" aria-label="Recipient's username with two button addons" />
                                            <Button variant="primary">Button</Button>
                                            <Button variant="success">Button</Button>
                                        </InputGroup>
                                    </Col>
                                </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ButtonCheckboxRadioCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
    </React.Fragment>
  )
}

export default ButtonCheckboxRadio