import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { RadiosCode } from './CheckboxRadioCode'

const Radios = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Radios"
                                description=""
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row>
                                <Col lg={4} md={6}>
                                    <div>
                                        <p className="text-muted fw-medium">Default Radios</p>
                                        <p className="text-muted">Use <code>type=&quot;radio&quot;</code> attribute to set a radio button and add <code>checked</code> attribute to set a radio checked by default.</p>
                                        <div className="form-check mb-2">
                                            <Form.Check type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                                            <label htmlFor="flexRadioDefault1">
                                                Default radio
                                            </label>
                                        </div>
                                        <div className="form-check">
                                            <Form.Check type="radio" name="flexRadioDefault" id="flexRadioDefault2" defaultChecked />
                                            <label htmlFor="flexRadioDefault2">
                                                Default checked radio
                                            </label>
                                        </div>
                                    </div>
                                </Col>
                                <Col lg={4} md={6}>
                                    <div className="mt-4 mt-md-0">
                                        <p className="text-muted fw-medium">Disabled Radios</p>
                                        <p className="text-muted">Use <code>disabled</code> attribute to set a radio button disabled and add <code>checked</code> attribute to set a radio checked by default.</p>
                                        <div className="form-check mb-2">
                                            <Form.Check type="radio" name="flexRadioDisabled" id="flexRadioDisabled" disabled />
                                            <label htmlFor="flexRadioDisabled" className='text-muted'>
                                                Disabled radio
                                            </label>
                                        </div>
                                        <div>
                                            <div className="form-check">
                                                <Form.Check type="radio" name="flexRadioDisabled" id="flexRadioCheckedDisabled" defaultChecked disabled />
                                                <label htmlFor="flexRadioCheckedDisabled" className='text-muted'>
                                                    Disabled checked radio
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                                <Col lg={4} md={6}>
                                    <div className="mt-4 mt-md-0">
                                        <p className="text-muted fw-medium">Radio Right</p>
                                        <p className="text-muted">Use <code>form-check-right</code> class to form-check class to set a radio button on the right side.</p>
                                        <div className="form-check form-check-right mb-2">
                                            <Form.Check type="radio" name="formradioRight" id="formradioRight1" />
                                            <label htmlFor="formradioRight1">
                                                Form Radio Right
                                            </label>
                                        </div>
                                        <div>
                                            <div className="form-check form-check-right">
                                                <Form.Check type="radio" value="" name="formradioRight" id="flexCheckCheckedDisabled2" defaultChecked disabled />
                                                <label htmlFor="flexCheckCheckedDisabled2" className='text-muted'>
                                                    Disabled checked radio
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<RadiosCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default Radios