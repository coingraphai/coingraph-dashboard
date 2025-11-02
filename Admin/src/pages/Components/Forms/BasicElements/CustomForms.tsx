import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, InputGroup, Row, Tab } from 'react-bootstrap'
import { CustomFormCode } from './BasicElementCode'

const CustomForms = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">             
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Custom Forms"
                                description="Input groups include support for custom selects and custom file inputs. Browser default versions of these are not supported."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <h5 className="fs-base mb-3">Select</h5>
                                    <Row className="g-3">
                                        <Col lg={6}>
                                            <InputGroup>
                                                <Form.Label className="input-group-text" htmlFor="inputGroupSelect01">Options</Form.Label>
                                                <Form.Select id="inputGroupSelect01">
                                                    <option defaultValue="Choose...">Choose...</option>
                                                    <option value="1">One</option>
                                                    <option value="2">Two</option>
                                                    <option value="3">Three</option>
                                                </Form.Select>
                                            </InputGroup>
                                        </Col>
                                        <Col lg={6}>
                                            <InputGroup>
                                                <Form.Select id="inputGroupSelect02">
                                                    <option defaultValue="Choose...">Choose...</option>
                                                    <option value="1">One</option>
                                                    <option value="2">Two</option>
                                                    <option value="3">Three</option>
                                                </Form.Select>
                                                <Form.Label className="input-group-text" htmlFor="inputGroupSelect02">Options</Form.Label>
                                            </InputGroup>
                                        </Col>
                                        <Col lg={6}>
                                            <InputGroup>
                                                <button className="btn btn-outline-primary" type="button">Button</button>
                                                <Form.Select id="inputGroupSelect03" aria-label="Example select with button addon">
                                                    <option defaultValue="Choose...">Choose...</option>
                                                    <option value="1">One</option>
                                                    <option value="2">Two</option>
                                                    <option value="3">Three</option>
                                                </Form.Select>
                                            </InputGroup>
                                        </Col>
                                        <Col lg={6}>
                                            <InputGroup>
                                                <Form.Select id="inputGroupSelect04" aria-label="Example select with button addon">
                                                    <option defaultValue="Choose...">Choose...</option>
                                                    <option value="1">One</option>
                                                    <option value="2">Two</option>
                                                    <option value="3">Three</option>
                                                </Form.Select>
                                                <button className="btn btn-outline-secondary" type="button">Button</button>
                                            </InputGroup>
                                        </Col>
                                    </Row>

                                    <div className="mt-4">
                                        <h5 className="fs-base mb-3">File Input</h5>
                                        <Row className="g-3">
                                            <Col lg={6}>
                                                <InputGroup>
                                                    <Form.Label className="input-group-text" htmlFor="inputGroupFile01">Upload</Form.Label>
                                                    <Form.Control type="file" id="inputGroupFile01" />
                                                </InputGroup>
                                            </Col>
                                            <Col lg={6}>
                                                <InputGroup>
                                                    <Form.Control type="file" id="inputGroupFile02" />
                                                    <Form.Label className="input-group-text" htmlFor="inputGroupFile02">Upload</Form.Label>
                                                </InputGroup>
                                            </Col>
                                            <Col lg={6}>
                                                <InputGroup>
                                                    <button className="btn btn-outline-primary" type="button" id="inputGroupFileAddon03">Button</button>
                                                    <Form.Control type="file" id="inputGroupFile03" aria-describedby="inputGroupFileAddon03" aria-label="Upload" />
                                                </InputGroup>
                                            </Col>
                                            <Col lg={6}>
                                                <InputGroup>
                                                    <Form.Control type="file" id="inputGroupFile04" aria-describedby="inputGroupFileAddon04" aria-label="Upload" />
                                                    <button className="btn btn-outline-success" type="button" id="inputGroupFileAddon04">Button</button>
                                                </InputGroup>
                                            </Col>
                                        </Row>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CustomFormCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
        </React.Fragment>
    )
}

export default CustomForms