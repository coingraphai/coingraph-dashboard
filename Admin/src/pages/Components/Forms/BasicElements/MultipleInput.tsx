import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, InputGroup, Row, Tab } from 'react-bootstrap'
import { MultipleInputCode } from './BasicElementCode'


const MultipleInput = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Multiple Inputs"
                                description="While multiple <code>input</code>s are supported visually, validation styles are only available for input groups with a single <code>input</code>."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <div>
                                <InputGroup className="mb-3">
                                    <span className="input-group-text">First and last name</span>
                                    <Form.Control type="text" aria-label="First name" />
                                    <Form.Control type="text" aria-label="Last name" />
                                </InputGroup>

                                <InputGroup className="mb-3">
                                    <span className="input-group-text">$</span>
                                    <span className="input-group-text">0.00</span>
                                    <Form.Control type="text" aria-label="Dollar amount (with dot and two decimal places)" />
                                </InputGroup>

                                <InputGroup>
                                    <Form.Control type="text" aria-label="Dollar amount (with dot and two decimal places)" />
                                    <span className="input-group-text">$</span>
                                    <span className="input-group-text">0.00</span>
                                </InputGroup>
                            </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<MultipleInputCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >

        </React.Fragment>
    )
}

export default MultipleInput