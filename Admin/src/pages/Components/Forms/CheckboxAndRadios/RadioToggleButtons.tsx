import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { OutlineCode, ToggleCode } from './CheckboxRadioCode'

const RadioToggleButtons = () => {
    return (
        <React.Fragment>
            <Row>
                <Col lg={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Radio Toggle Buttons"
                                description="Create button-like checkboxes and radio buttons by using btn styles rather than form-check-label class on the <label> elements. These toggle buttons can further be grouped in a button group if needed."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <div className="hstack gap-2 flex-wrap">
                                <input type="radio" className="btn-check" name="options" id="option1" defaultChecked />
                                <label className="btn btn-secondary" htmlFor="option1">Checked</label>

                                <input type="radio" className="btn-check" name="options" id="option2" />
                                <label className="btn btn-secondary" htmlFor="option2">Radio</label>

                                <input type="radio" className="btn-check" name="options" id="option3" disabled />
                                <label className="btn btn-secondary" htmlFor="option3">Disabled</label>

                                <input type="radio" className="btn-check" name="options" id="option4" />
                                <label className="btn btn-secondary" htmlFor="option4">Radio</label>
                            </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ToggleCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Tab.Container >

                </Col >

                <Col lg={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Outlined Styles"
                                description="Different variants of <code>btn</code> attribute, such as the various outlined styles, are supported."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <div className="hstack gap-2 flex-wrap">
                                        <input type="checkbox" className="btn-check" id="btn-check-outlined" />
                                        <label className="btn btn-outline-primary" htmlFor="btn-check-outlined">Single toggle</label>

                                        <input type="checkbox" className="btn-check" id="btn-check-2-outlined" defaultChecked />
                                        <label className="btn btn-outline-secondary" htmlFor="btn-check-2-outlined">Checked</label>

                                        <input type="radio" className="btn-check" name="options-outlined" id="success-outlined" defaultChecked />
                                        <label className="btn btn-outline-success" htmlFor="success-outlined">Checked success radio</label>

                                        <input type="radio" className="btn-check" name="options-outlined" id="danger-outlined" />
                                        <label className="btn btn-outline-danger" htmlFor="danger-outlined">Danger radio</label>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<OutlineCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Tab.Container >

                </Col >

            </Row >
        </React.Fragment>
    )
}

export default RadioToggleButtons