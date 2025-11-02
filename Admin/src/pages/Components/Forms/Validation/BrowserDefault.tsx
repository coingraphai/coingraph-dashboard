import React from 'react'
import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import { Button, Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { BrowserdefaultCode } from './BasicElementCode'

const BrowserDefault = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Browser default"
                                description="Not interested in custom validation feedback messages or writing JavaScript to change form behaviors? All good, you can use the browser defaults. Try submitting the form below. Depending on your browser and OS, you’ll see a slightly different style of feedback.While these feedback styles cannot be styled with CSS, you can still customize the feedback text through JavaScript."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">

                                    <Form className="row g-3">
                                        <Col md={4}>
                                            <Form.Label htmlFor="validationDefault01">First name</Form.Label>
                                            <Form.Control type="text" id="validationDefault01" defaultValue="Mark" required />
                                        </Col>
                                        <Col md={4}>
                                            <Form.Label htmlFor="validationDefault02">Last name</Form.Label>
                                            <Form.Control type="text" id="validationDefault02" defaultValue="Otto" required />
                                        </Col>
                                        <Col md={4}>
                                            <Form.Label htmlFor="validationDefaultUsername">Username</Form.Label>
                                            <div className="input-group">
                                                <span className="input-group-text" id="inputGroupPrepend2">@</span>
                                                <Form.Control type="text" id="validationDefaultUsername" aria-describedby="inputGroupPrepend2" required />
                                            </div>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Label htmlFor="validationDefault03">City</Form.Label>
                                            <Form.Control type="text" id="validationDefault03" required />
                                        </Col>
                                        <Col md={3}>
                                            <Form.Label htmlFor="validationDefault04">State</Form.Label>
                                            <select className="form-select" id="validationDefault04" required >
                                                <option disabled defaultValue="">Choose...</option>
                                                <option>...</option>
                                            </select>
                                        </Col>
                                        <Col md={3}>
                                            <Form.Label htmlFor="validationDefault05">Zip</Form.Label>
                                            <Form.Control type="text" id="validationDefault05" required />
                                        </Col>
                                        <Col className="col-12">
                                            <div className="form-check">
                                                <Form.Check type="checkbox" defaultValue="" id="invalidCheck2" required />
                                                <Form.Label className="form-check-label" htmlFor="invalidCheck2">
                                                    Agree to terms and conditions
                                                </Form.Label>
                                            </div>
                                        </Col>
                                        <Col className="col-12">
                                            <Button variant='primary' type="submit">Submit form</Button>
                                        </Col>
                                    </Form>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<BrowserdefaultCode />} height={352} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default BrowserDefault