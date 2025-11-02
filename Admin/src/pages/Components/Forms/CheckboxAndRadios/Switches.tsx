import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { SwitchesCode } from './CheckboxRadioCode'

const Switches = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Switches"
                                description=""
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row>
                                <Col lg={4} md={6}>
                                    <div>
                                        <p className="text-muted fw-medium">Deafult Switches</p>
                                        <p className="text-muted">Use <code>form-switch</code> class to form-check class to set a switch and add <code>checked</code> attribute to set a switch checked by default.</p>
                                        <div className="form-check form-switch mb-2">
                                            <Form.Check type="checkbox" role="switch" id="flexSwitchCheckDefault" />
                                            <label htmlFor="flexSwitchCheckDefault">Default switch input</label>
                                        </div>

                                        <div className="form-check form-switch">
                                            <Form.Check type="checkbox" role="switch" id="flexSwitchCheckChecked" defaultChecked />
                                            <label htmlFor="flexSwitchCheckChecked">Checked switch input</label>
                                        </div>
                                    </div>
                                </Col>

                                <Col lg={4} md={6}>
                                    <div className="mt-4 mt-md-0">
                                        <p className="text-muted fw-medium">Disabled Switchs</p>
                                        <p className="text-muted">Use <code>disabled</code> attribute to set a radio button disabled and add <code>checked</code> attribute to set a switch checked by default.</p>
                                        <div className="form-check form-switch mb-2">
                                            <Form.Check type="checkbox" role="switch" id="flexSwitchCheckDisabled" disabled />
                                            <label className="form-check-label text-muted" htmlFor="flexSwitchCheckDisabled">Switch input</label>
                                        </div>

                                        <div className="form-check form-switch">
                                            <Form.Check type="checkbox" role="switch" id="flexSwitchCheckCheckedDisabled1" defaultChecked disabled />
                                            <label className="form-check-label text-muted" htmlFor="flexSwitchCheckCheckedDisabled1">Disabled checked switch input</label>
                                        </div>
                                    </div>
                                </Col>
                                <Col lg={4} md={6}>
                                    <div className="mt-4 mt-md-0">
                                        <p className="text-muted fw-medium">Switch Right</p>
                                        <p className="text-muted">Use <code>form-check-right</code> class to form-check class to set a switch button on the right side.</p>
                                        <div>
                                            <div className="form-check form-switch form-check-right mb-2">
                                                <Form.Check type="switch" role="switch" id="flexSwitchCheckRightDisabled" defaultChecked />
                                                <label htmlFor="flexSwitchCheckRightDisabled">Switch Right input</label>
                                            </div>
                                        </div>

                                        <div>
                                            <div className="form-check form-switch form-check-right">
                                                <Form.Check type="switch" role="switch" id="flexSwitchCheckCheckedDisabled2" disabled />
                                                <label htmlFor="flexSwitchCheckCheckedDisabled2" className='text-muted'>Disabled checked switch input</label>
                                            </div>
                                        </div>

                                    </div>
                                </Col>

                                <Col lg={4} md={6}>
                                    <div className="mt-3">
                                        <p className="text-muted fw-medium">Switch sizes</p>
                                        <p className="text-muted">Use <code>form-switch-md</code> class to set a medium size switch button and <code>form-switch-lg</code> class to form-check class to set a large size switch button respectively. No such class is required for small size switch button.</p>

                                        <div className="form-check form-switch mb-3" dir="ltr">
                                            <Form.Check id="customSwitchsizesm" defaultChecked />
                                            <label htmlFor="customSwitchsizesm">Small Size Switch</label>
                                        </div>

                                        <div className="form-check form-switch form-switch-md mb-3" dir="ltr">
                                            <Form.Check id="customSwitchsizemd" />
                                            <label htmlFor="customSwitchsizemd">Medium Size Switch</label>
                                        </div>

                                        <div className="form-check form-switch form-switch-lg" dir="ltr">
                                            <Form.Check id="customSwitchsizelg" defaultChecked />
                                            <label htmlFor="customSwitchsizelg">Large Size Switch</label>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SwitchesCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default Switches