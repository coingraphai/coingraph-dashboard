import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { InlineCheckboxRadiosCode } from './CheckboxRadioCode'

const InlineCheckboxRadios = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Inline Checkbox & Radios"
                                description="Use <code>form-check-inline</code> class to form-check class to set horizontally align checkboxes, radios, or switches."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row>
                                <Col lg={4}>
                                    <div className="mt-4 mt-lg-0">
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="checkbox" id="inlineCheckbox6" value="option1" />
                                            <label htmlFor="inlineCheckbox6">1</label>
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="checkbox" id="inlineCheckbox7" value="option2" />
                                            <label htmlFor="inlineCheckbox7">2</label>
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="checkbox" id="inlineCheckbox8" value="option3" disabled />
                                            <label htmlFor="inlineCheckbox8" className='text-muted'>3 (disabled)</label>
                                        </div>
                                    </div>
                                </Col>

                                <Col lg={4}>
                                    <div className="mt-4 mt-lg-0">
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="radio" name="inlineRadioOptions1" id="inlineRadio1" value="option1" />
                                            <label htmlFor="inlineRadio1">1</label>
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="radio" name="inlineRadioOptions2" id="inlineRadio2" value="option2" />
                                            <label htmlFor="inlineRadio2">2</label>
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <Form.Check type="radio" name="inlineRadioOptions3" id="inlineRadio3" value="option3" disabled />
                                            <label htmlFor="inlineRadio3" className='text-muted'>3 (disabled)</label>
                                        </div>
                                    </div>
                                </Col>

                                <Col lg={4}>
                                    <div className="mt-4 mt-lg-0">
                                        <div className="form-check form-switch form-check-inline" dir="ltr">
                                            <Form.Check type="checkbox" id="inlineswitch5" />
                                            <label htmlFor="inlineswitch5">1</label>
                                        </div>
                                        <div className="form-check form-switch form-check-inline" dir="ltr">
                                            <Form.Check type="checkbox" id="inlineswitch6" />
                                            <label htmlFor="inlineswitch6">2</label>
                                        </div>
                                        <div className="form-check form-switch form-check-inline" dir="ltr">
                                            <Form.Check type="checkbox" id="inlineswitchdisabled2" disabled />
                                            <label htmlFor="inlineswitchdisabled2" className='text-muted'>2</label>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<InlineCheckboxRadiosCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default InlineCheckboxRadios