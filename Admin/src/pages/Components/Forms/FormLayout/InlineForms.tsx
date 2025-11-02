import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Button, Card, Col, Form, InputGroup, Row, Tab } from 'react-bootstrap'
import { InlineFormCode } from './FormLayoutCode'


const InlineForms = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Inline Forms"
                                description="Use <code>row-cols-*</code> class to set form inline."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Form action="#">
                                        <Row className="row-cols-lg-auto g-3 align-items-center">
                                            <Col className="col-12">
                                                <Form.Label className="visually-hidden" htmlFor="inlineFormInputGroupUsername">Username</Form.Label>
                                                <InputGroup>
                                                    <div className="input-group-text">@</div>
                                                    <Form.Control type="text" id="inlineFormInputGroupUsername" placeholder="Username" />
                                                </InputGroup>
                                            </Col>
                                            <Col className="col-12">
                                                <Form.Label className="visually-hidden" htmlFor="inlineFormSelectPref">Preference</Form.Label>
                                                <Form.Select data-choices data-choices-sorting="true" id="inlineFormSelectPref">
                                                    <option defaultValue="">Choose...</option>
                                                    <option value="1">One</option>
                                                    <option value="2">Two</option>
                                                    <option value="3">Three</option>
                                                </Form.Select>
                                            </Col>
                                            <Col className="col-12">
                                                <div className="form-check">
                                                    <Form.Check type="checkbox" id="inlineFormCheck" />
                                                    <label htmlFor="inlineFormCheck">
                                                        Remember me
                                                    </label>
                                                </div>
                                            </Col>
                                            <div className="col-12">
                                                <Button type="button" variant="primary">Submit</Button>
                                            </div>
                                        </Row>
                                    </Form>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<InlineFormCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default InlineForms