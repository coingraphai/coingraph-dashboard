import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, InputGroup, Row, Tab } from 'react-bootstrap'
import { InputGroupSizingCode } from './BasicElementCode'

const InputGroupSizing = () => {
  return (
    <React.Fragment>
        <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Input Group Sizing"
                                description="Use <code>input-group-sm</code> class to set a small size input group and <code>input-group-lg</code> class to input-group class to set a large size input group respectively. no such class is required for a default size input group."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row className="align-items-center g-3">
                                <Col lg={4}>
                                    <InputGroup className="input-group-sm">
                                        <span className="input-group-text" id="inputGroup-sizing-sm">Small</span>
                                        <Form.Control type="text" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-sm" />
                                    </InputGroup>
                                </Col>
                                <Col lg={4}>
                                    <InputGroup>
                                        <span className="input-group-text" id="inputGroup-sizing-default">Default</span>
                                        <Form.Control type="text" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default" />
                                    </InputGroup>
                                </Col>
                                <Col lg={4}>
                                    <InputGroup className="input-group-lg">
                                        <span className="input-group-text" id="inputGroup-sizing-lg">Large</span>
                                        <Form.Control type="text" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                                    </InputGroup>
                                </Col>
                            </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<InputGroupSizingCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
    </React.Fragment>
  )
}

export default InputGroupSizing
