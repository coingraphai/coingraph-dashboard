import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion';
import React from 'react'


import { Card, Col, Form, Row, Tab } from 'react-bootstrap';
import { SupportedElementsCode } from './BasicElementCode';

const SupportedElements = () => {

    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Supported Elements"
                                description="Block-level or inline-level form text can be created using <code>.form-text</code>."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Form className="was-validated">
                                        <div className="mb-3">
                                            <Form.Label htmlFor="validationTextarea">Textarea</Form.Label>
                                            <Form.Control as="textarea" type="text-area" className="form-control is-invalid" id="validationTextarea" placeholder="Required example textarea" required></Form.Control>
                                            <Form.Control.Feedback type="invalid">
                                                Please enter a message in the textarea.
                                            </Form.Control.Feedback>
                                        </div>
                                    </Form>

                                    <Form className="was-validated">
                                        <div className="mb-3">
                                            <Form.Label htmlFor="validationTextarea">Textarea</Form.Label>
                                            <Form.Control as="textarea" type="text-area" className="form-control is-invalid" id="validationTextarea" placeholder="Required example textarea" required></Form.Control>
                                            <Form.Control.Feedback type="invalid">
                                                Please enter a message in the textarea.
                                            </Form.Control.Feedback>
                                        </div>

                                        <div className="form-check mb-3">
                                            <input type="checkbox" className="form-check-input" id="validationFormCheck1" required />
                                            <label className="form-check-label" htmlFor="validationFormCheck1">Check this checkbox</label>
                                            <Form.Control.Feedback type="invalid">Example invalid feedback text</Form.Control.Feedback>
                                        </div>

                                        <div className="form-check">
                                            <input type="radio" className="form-check-input" id="validationFormCheck2" name="radio-stacked" required />
                                            <label className="form-check-label" htmlFor="validationFormCheck2">Toggle this radio</label>
                                        </div>
                                        <div className="form-check mb-3">
                                            <input type="radio" className="form-check-input" id="validationFormCheck3" name="radio-stacked" required />
                                            <label className="form-check-label" htmlFor="validationFormCheck3">Or toggle this other radio</label>
                                            <Form.Control.Feedback type="invalid">More example invalid feedback text</Form.Control.Feedback>
                                        </div>

                                        <div className="mb-3">
                                            <select className="form-select" required aria-label="select example">
                                                <option defaultValue="">Open this select menu</option>
                                                <option value="1">One</option>
                                                <option value="2">Two</option>
                                                <option value="3">Three</option>
                                            </select>
                                            <Form.Control.Feedback type="invalid">Example invalid select feedback</Form.Control.Feedback>
                                        </div>

                                        <div className="mb-0">
                                            <button className="btn btn-primary" type="submit" disabled>Submit form</button>
                                        </div>
                                    </Form>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SupportedElementsCode />} height={352} />
                                </Tab.Pane>
                            </Tab.Content>

                        </Card>
                    </Col>
                </Row>
            </Tab.Container>

        </React.Fragment>
    )
}

export default SupportedElements