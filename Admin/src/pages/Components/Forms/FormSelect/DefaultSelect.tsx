import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { DefaultSelectCode } from './FormSelectCode'

const DefaultSelect = () => {
  return (
    <React.Fragment>
        <Tab.Container defaultActiveKey="Preview">             
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Default Select"
                                description="Use <code>select</code> attribute with numerous options to show value with choice's option."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row>
                                <Col lg={6}>
                                    <Form.Select className="mb-3" aria-label="Default select example">
                                        <option defaultValue="Select your Status">Select your Status </option>
                                        <option value="1">Declined Payment</option>
                                        <option value="2">Delivery Error</option>
                                        <option value="3">Wrong Amount</option>
                                    </Form.Select>
                                </Col>
                                <Col lg={6}>
                                    <Form.Select className="rounded-pill mb-3" aria-label="Default select example">
                                        <option defaultValue="Search for services">Search for services</option>
                                        <option value="1">Information Architecture</option>
                                        <option value="2">UI/UX Design</option>
                                        <option value="3">Back End Development</option>
                                    </Form.Select>
                                </Col>
                                <Col lg={6}>
                                    <Form.Select aria-label="Disabled select example" disabled>
                                        <option defaultValue="Open this select menu (Disabled)">Open this select menu (Disabled)</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                    </Form.Select>
                                </Col>
                            </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DefaultSelectCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
    </React.Fragment>
  )
}

export default DefaultSelect