import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { SwithchesColorCode } from './CheckboxRadioCode'

const SwitchesColor = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Switches Color"
                                description="Use <code>form-check-</code> class with below-mentioned color variation to set a color switch."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row>
                                <Col md={6}>
                                    <div>
                                        <div className="form-check form-switch mb-3">
                                            <Form.Check type="checkbox" role="switch" id="SwitchCheck1" defaultChecked />
                                            <label htmlFor="SwitchCheck1">Switch Default</label>
                                        </div>

                                        <div className="form-check form-switch form-switch-secondary mb-3">
                                            <Form.Check type="checkbox" role="switch" id="SwitchCheck2" defaultChecked />
                                            <label htmlFor="SwitchCheck2">Switch Secondary</label>
                                        </div>

                                        <div className="form-check form-switch form-switch-success mb-3">
                                            <Form.Check type="checkbox" role="switch" id="SwitchCheck3" defaultChecked />
                                            <label htmlFor="SwitchCheck3">Switch Success</label>
                                        </div>

                                        <div className="form-check form-switch form-switch-warning mb-2 mb-md-0">
                                            <Form.Check type="checkbox" role="switch" id="SwitchCheck4" defaultChecked />
                                            <label htmlFor="SwitchCheck4">Switch Warning</label>
                                        </div>
                                    </div>
                                </Col>

                                <Col md={6}>
                                    <div>
                                        <div className="form-check form-switch form-switch-danger mb-3">
                                            <Form.Check type="checkbox" role="switch" id="SwitchCheck5" defaultChecked />
                                            <label htmlFor="SwitchCheck5">Switch Danger</label>
                                        </div>

                                        <div className="form-check form-switch form-switch-info mb-3">
                                            <Form.Check type="checkbox" role="switch" id="SwitchCheck6" defaultChecked />
                                            <label htmlFor="SwitchCheck6">Switch Info</label>
                                        </div>

                                        <div className="form-check form-switch form-switch-dark mb-3">
                                            <Form.Check type="checkbox" role="switch" id="SwitchCheck7" defaultChecked />
                                            <label htmlFor="SwitchCheck7">Switch Dark</label>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SwithchesColorCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default SwitchesColor