import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { CustomRadioCode } from './CheckboxRadioCode'

const CustomRadio = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Custom Radio"
                                description="Use <code>form-check-</code> className with below-mentioned color variation to set a color radio."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col md={6}>
                                            <div>
                                                <div className="form-check form-radio-primary mb-3">
                                                    <Form.Check type="radio" name="formradiocolor1" id="formradioRight5" defaultChecked />
                                                    <label htmlFor="formradioRight5">
                                                        Radio Primary
                                                    </label>
                                                </div>

                                                <div className="form-check form-radio-secondary mb-3">
                                                    <Form.Check type="radio" name="formradiocolor2" id="formradioRight6" defaultChecked />
                                                    <label htmlFor="formradioRight6">
                                                        Radio Secondary
                                                    </label>
                                                </div>

                                                <div className="form-check form-radio-success mb-3">
                                                    <Form.Check type="radio" name="formradiocolor3" id="formradioRight7" defaultChecked />
                                                    <label htmlFor="formradioRight7">
                                                        Radio Success
                                                    </label>
                                                </div>

                                                <div className="form-check form-radio-warning mb-3">
                                                    <Form.Check type="radio" name="formradiocolor4" id="formradioRight8" defaultChecked />
                                                    <label htmlFor="formradioRight8">
                                                        Radio Warning
                                                    </label>
                                                </div>

                                                <div className="form-check form-radio-danger mb-3">
                                                    <Form.Check type="radio" name="formradiocolor5" id="formradioRight9" defaultChecked />
                                                    <label htmlFor="formradioRight9">
                                                        Radio Danger
                                                    </label>
                                                </div>

                                                <div className="form-check form-radio-info mb-3">
                                                    <Form.Check type="radio" name="formradiocolor6" id="formradioRight10" defaultChecked />
                                                    <label htmlFor="formradioRight10">
                                                        Radio Info
                                                    </label>
                                                </div>

                                                <div className="form-check form-radio-dark">
                                                    <Form.Check type="radio" name="formradiocolor7" id="formradioRight11" defaultChecked />
                                                    <label htmlFor="formradioRight11">
                                                        Radio Dark
                                                    </label>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CustomRadioCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default CustomRadio