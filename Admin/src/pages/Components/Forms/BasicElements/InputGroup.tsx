import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab, InputGroup } from 'react-bootstrap'
import { InputGroupCode } from './BasicElementCode'


const InputGroups = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Input Group"
                                description="Use <code>InputGroup</code> class to div element which contains input attribute to wrap a default input in the group."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <div>
                                <h5 className="fs-base">Basic example</h5>
                                <p className="text-muted">Use <code>input-group</code> class to div element which contains input attribute to wrap a default input in the group.</p>
                                <Row className="g-3">
                                    <Col lg={6}>
                                        <InputGroup>
                                            <span className="input-group-text" id="basic-addon1">@</span>
                                            <Form.Control type="text" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <InputGroup>
                                            <Form.Control type="text" placeholder="Recipient's username" aria-label="Recipient's username" aria-describedby="basic-addon2" />
                                            <span className="input-group-text" id="basic-addon2">@example.com</span>
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <InputGroup>
                                            <span className="input-group-text">$</span>
                                            <Form.Control type="text" aria-label="Amount (to the nearest dollar)" />
                                            <span className="input-group-text">.00</span>
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <InputGroup>
                                            <Form.Control type="text" placeholder="Username" aria-label="Username" />
                                            <span className="input-group-text">@</span>
                                            <Form.Control type="text" placeholder="Server" aria-label="Server" />
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <InputGroup>
                                            <span className="input-group-text">With textarea</span>
                                            <textarea className="form-control" aria-label="With textarea" rows={2}></textarea>
                                        </InputGroup>
                                    </Col>
                                    <Col lg={6}>
                                        <Form.Label htmlFor="basic-url" className="form-label">Your vanity URL</Form.Label>
                                        <InputGroup>
                                            <span className="input-group-text" id="basic-addon3">https://example.com/users/</span>
                                            <Form.Control type="text" id="basic-url" aria-describedby="basic-addon3" />
                                        </InputGroup>
                                    </Col>
                                </Row>
                            </div>

                            <div className="mt-4">
                                <h5 className="fs-base">Wrapping</h5>
                                <p className="text-muted">Input groups wrap by default via <code>flex-wrap: wrap</code> in order to accommodate custom form field validation within an input group. You may disable this with <code>flex-nowrap</code> class.</p>
                                <div className="input-group flex-nowrap">
                                    <span className="input-group-text" id="addon-wrapping">@</span>
                                    <Form.Control type="text" placeholder="Username" aria-label="Username" aria-describedby="addon-wrapping" />
                                </div>
                            </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<InputGroupCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default InputGroups