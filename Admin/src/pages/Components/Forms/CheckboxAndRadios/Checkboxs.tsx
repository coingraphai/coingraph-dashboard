import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { CheckboxsCode } from './CheckboxRadioCode'

const Checkboxs = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Checkbox"
                                description=""
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col lg={4} md={6}>
                                            <div>
                                                <p className="text-muted fw-medium">Default Checkbox</p>
                                                <p className="text-muted">Use <code>type=&quot;checkbox&quot;</code> attribute to set a checkbox and add <code>checked</code>attribute to set a checkbox checked by default.</p>
                                                <div className="form-check mb-2">
                                                    <Form.Check type="checkbox" id="formCheck1" />
                                                    <label className="form-check-label" htmlFor="formCheck1">
                                                        Default checkbox
                                                    </label>
                                                </div>
                                                <div className="form-check">
                                                    <Form.Check type="checkbox" id="formCheck2" defaultChecked />
                                                    <label className="form-check-label" htmlFor="formCheck1">
                                                        Checked checkbox
                                                    </label>
                                                </div>
                                            </div>
                                        </Col>

                                        <Col lg={4} md={6}>
                                            <div className="mt-4 mt-md-0">
                                                <p className="text-muted fw-medium">Disabled Checkbox</p>
                                                <p className="text-muted">Use <code>disabled</code> attribute to set a checkbox disabled and add <code>checked</code> attribute to set a checkbox checked by default.</p>
                                                <div>
                                                    <div className="form-check form-check-right mb-2">
                                                        <Form.Check type="checkbox" value="" id="flexCheckDisabled" disabled />
                                                        <label className="form-check-label text-muted" htmlFor="flexCheckDisabled">
                                                            Disabled checkbox
                                                        </label>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="form-check form-check-right">
                                                        <Form.Check type="checkbox" id="flexCheckCheckedDisabled" defaultValue="" disabled defaultChecked />
                                                        <label className="form-check-label text-muted" htmlFor="flexCheckCheckedDisabled">
                                                            Disabled checked checkbox
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>

                                        <Col lg={4} md={6}>
                                            <div className="mt-4 mt-md-0">
                                                <p className="text-muted fw-medium">Checkbox Right</p>
                                                <p className="text-muted">Use <code>form-check-right</code> class to form-check class to set a checkbox on the right side.</p>
                                                <div className="form-check form-check-right mb-2">
                                                    <Form.Check type="checkbox" name="formCheckboxRight" id="formCheckboxRight1" defaultChecked />
                                                    <label className="form-check-label" htmlFor="formCheckboxRight1">
                                                        Form Radio Right
                                                    </label>
                                                </div>
                                                <div>
                                                    <div className="form-check form-check-right">
                                                        <Form.Check type="checkbox" value="" id="flexCheckCheckedRightDisabled" defaultChecked disabled />
                                                        <label className="form-check-label text-muted" htmlFor="flexCheckCheckedRightDisabled">
                                                            Disabled checked checkbox
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>

                                        <Col lg={6}>
                                            <div className="mt-3">
                                                <p className="text-muted fw-medium">Indeterminate</p>
                                                <div>
                                                    <div className="form-check">
                                                        <Form.Check type="checkbox" value="" id="defaultIndeterminateCheck" />
                                                        <label className="form-check-label" htmlFor="defaultIndeterminateCheck">
                                                            Indeterminate checkbox
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CheckboxsCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default Checkboxs