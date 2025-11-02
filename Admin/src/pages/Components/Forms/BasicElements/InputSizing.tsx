import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { InputSizingCode } from './BasicElementCode'

const InputSizing = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Input Sizing"
                                description="Use <code>form-control-lg</code> class to set large size input and Use <code>form-control-sm</code> className to set small size input. No class is needed for default size input."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="align-items-center g-3">
                                        <Col lg={4}>
                                            <Form.Control className="form-control-sm" type="text" placeholder=".form-control-sm" />
                                        </Col>
                                        <Col lg={4}>
                                            <Form.Control type="text" placeholder=".form-control" />
                                        </Col>
                                        <Col lg={4}>
                                            <Form.Control className="form-control-lg" type="text" placeholder=".form-control-lg" />
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<InputSizingCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment >
    )
}

export default InputSizing