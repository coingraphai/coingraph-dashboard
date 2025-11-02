import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { SelectSizeCode } from './FormSelectCode'

const SelectSize = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Select Size"
                                description="Use <code>form-select-sm</code> className to set small select size and <code>form-select-lg</code> className to form-select class to set large select size. No such class is required for default select size."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row className="align-items-center g-3">
                                <Col lg={4}>
                                    <Form.Select className="form-select-sm" aria-label=".form-select-sm example">
                                        <option defaultValue="Open this select menu">Open this select menu</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                    </Form.Select>
                                </Col>
                                <Col lg={4}>
                                    <Form.Select aria-label=".form-select-sm example">
                                        <option defaultValue="Open this select menu">Open this select menu</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                    </Form.Select>
                                </Col>
                                <Col lg={4}>
                                    <Form.Select className="form-select-lg" aria-label=".form-select-lg example">
                                        <option defaultValue="Open this select menu">Open this select menu</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                    </Form.Select>
                                </Col>
                            </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SelectSizeCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default SelectSize