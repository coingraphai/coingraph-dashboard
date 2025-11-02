import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { CustomCheckboxCode } from './CheckboxRadioCode'

const CustomCheckbox = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Custom Checkbox"
                                description="Use <code>form-check-</code> class with below-mentioned color variation to set a color checkbox."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col md={6}>
                                            <div>
                                                <div className="form-check mb-3">
                                                    <Form.Check type="checkbox" id="formCheck6" defaultChecked />
                                                    <label htmlFor="formCheck6">
                                                        Checkbox Primary
                                                    </label>
                                                </div>
                                                <div className="form-check form-check-secondary mb-3">
                                                    <Form.Check type="checkbox" id="formCheck7" defaultChecked />
                                                    <label htmlFor="formCheck7">
                                                        Checkbox Secondary
                                                    </label>
                                                </div>
                                                <div className="form-check form-check-success mb-3">
                                                    <Form.Check type="checkbox" id="formCheck8" defaultChecked />
                                                    <label htmlFor="formCheck8">
                                                        Checkbox Success
                                                    </label>
                                                </div>
                                                <div className="form-check form-check-warning mb-3">
                                                    <Form.Check type="checkbox" id="formCheck9" defaultChecked />
                                                    <label htmlFor="formCheck9">
                                                        Checkbox Warning
                                                    </label>
                                                </div>
                                                <div className="form-check form-check-danger mb-3">
                                                    <Form.Check type="checkbox" id="formCheck10" defaultChecked />
                                                    <label htmlFor="formCheck10">
                                                        Checkbox Danger
                                                    </label>
                                                </div>
                                                <div className="form-check form-check-info mb-3">
                                                    <Form.Check type="checkbox" id="formCheck11" defaultChecked />
                                                    <label htmlFor="formCheck11">
                                                        Checkbox Info
                                                    </label>
                                                </div>
                                                <div className="form-check form-check-dark">
                                                    <Form.Check type="checkbox" id="formCheck12" defaultChecked />
                                                    <label htmlFor="formCheck12">
                                                        Checkbox Dark
                                                    </label>
                                                </div>
                                            </div>
                                        </Col>
                                        <Col md={6}>
                                            <div className="mt-4 mt-md-0">
                                                <p className="text-muted">Use <code>form-check-outline</code> class and <code>form-check-</code> class with below-mentioned color variation to set a color checkbox with outline.</p>

                                                <div>
                                                    <div className="form-check form-check-outline form-check-primary mb-3">
                                                        <Form.Check type="checkbox" id="formCheck13" defaultChecked />
                                                        <label className="form-check-label" htmlFor="formCheck13">
                                                            Checkbox Outline Primary
                                                        </label>
                                                    </div>
                                                    <div className="form-check form-check-outline form-check-secondary mb-3">
                                                        <Form.Check type="checkbox" id="formCheck14" defaultChecked />
                                                        <label className="form-check-label" htmlFor="formCheck14">
                                                            Checkbox Outline Secondary
                                                        </label>
                                                    </div>
                                                    <div className="form-check form-check-outline form-check-success mb-3">
                                                        <Form.Check type="checkbox" id="formCheck15" defaultChecked />
                                                        <label className="form-check-label" htmlFor="formCheck15">
                                                            Checkbox Outline Success
                                                        </label>
                                                    </div>
                                                    <div className="form-check form-check-outline form-check-warning mb-3">
                                                        <Form.Check type="checkbox" id="formCheck16" defaultChecked />
                                                        <label className="form-check-label" htmlFor="formCheck16">
                                                            Checkbox Outline Warning
                                                        </label>
                                                    </div>
                                                    <div className="form-check form-check-outline form-check-danger mb-3">
                                                        <Form.Check type="checkbox" id="formCheck17" defaultChecked />
                                                        <label className="form-check-label" htmlFor="formCheck17">
                                                            Checkbox Outline Danger
                                                        </label>
                                                    </div>
                                                    <div className="form-check form-check-outline form-check-info mb-3">
                                                        <Form.Check type="checkbox" id="formCheck18" defaultChecked />
                                                        <label className="form-check-label" htmlFor="formCheck18">
                                                            Checkbox Outline Info
                                                        </label>
                                                    </div>
                                                    <div className="form-check form-check-outline form-check-dark">
                                                        <Form.Check type="checkbox" id="formCheck19" defaultChecked />
                                                        <label className="form-check-label" htmlFor="formCheck19">
                                                            Checkbox Outline Dark
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CustomCheckboxCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default CustomCheckbox