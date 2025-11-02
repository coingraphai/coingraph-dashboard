import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { WithoutLabelCode } from './CheckboxRadioCode'

const WithoutLabels = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Without Labels"
                                description="Omit the wrapping, <code>form-check</code> class for checkboxes, radios, or switches that have no label text. Remember to still provide some form of accessible name for assistive technologies (for instance, using aria-label)."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row>
                                <Col lg={4}>
                                    <div className="mt-4 mt-lg-0">
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="checkbox" id="inlineCheckbox1" value="option1" />
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="checkbox" id="inlineCheckbox2" value="option2" />
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="checkbox" id="inlineCheckbox3" value="option3" disabled />
                                        </div>
                                    </div>
                                </Col>

                                <Col lg={4}>
                                    <div className="mt-4 mt-lg-0">
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="radio" name="inlineRadioOptions" id="WithoutinlineRadio1" value="option1" />
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="radio" name="inlineRadioOptions" id="WithoutinlineRadio2" value="option2" />
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="radio" name="inlineRadioOptions" id="WithoutinlineRadio3" value="option3" disabled />
                                        </div>
                                    </div>
                                </Col>

                                <Col lg={4}>
                                    <div className="mt-4 mt-lg-0">
                                        <div className="form-check form-switch form-check-inline" dir="ltr">
                                            <Form.Check type="checkbox" id="inlineswitch" />
                                        </div>
                                        <div className="form-check form-switch form-check-inline" dir="ltr">
                                            <Form.Check type="checkbox" id="inlineswitch1" />
                                        </div>
                                        <div className="form-check form-switch form-check-inline" dir="ltr">
                                            <Form.Check type="checkbox" id="inlineswitchdisabled" disabled />
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<WithoutLabelCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default WithoutLabels