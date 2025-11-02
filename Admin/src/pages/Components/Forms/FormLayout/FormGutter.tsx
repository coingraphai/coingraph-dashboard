import React from 'react'
import { Button, Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { GutterCode } from './FormLayoutCode'
import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'

const FormGutter = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Gutters"
                                description="By adding gutter modifier classes, you can have control over the gutter width in as well the inline as block direction. Also requires the $enable-grid-classes Sass variable to be enabled (on by default)."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                        <Form action="#" className="row g-3">
                                            <Col md={12}>
                                                <Form.Label htmlFor="fullnameInput">Name</Form.Label>
                                                <Form.Control type="text" id="fullnameInput" placeholder="Enter your name" />
                                            </Col>
                                            <Col md={6}>
                                                <Form.Label htmlFor="inputEmail4">Email</Form.Label>
                                                <Form.Control type="email" id="inputEmail4" placeholder="admin@Themesdesign.com" />
                                            </Col>
                                            <Col md={6}>
                                                <Form.Label htmlFor="inputPassword4">Password</Form.Label>
                                                <Form.Control type="password" id="inputPassword4" placeholder="Password" autoComplete='off' />
                                            </Col>
                                            <Col className="col-12">
                                                <Form.Label htmlFor="inputAddress">Address</Form.Label>
                                                <Form.Control type="text" id="inputAddress" placeholder="1234 Main St" />
                                            </Col>
                                            <Col className="col-12">
                                                <Form.Label htmlFor="inputAddress2">Address 2</Form.Label>
                                                <Form.Control type="text" id="inputAddress2" placeholder="Apartment, studio, or floor" />
                                            </Col>
                                            <Col md={6}>
                                                <Form.Label htmlFor="inputCity">City</Form.Label>
                                                <Form.Control type="text" id="inputCity" placeholder="Enter your city" />
                                            </Col>
                                            <Col md={4}>
                                                <Form.Label htmlFor="inputState">State</Form.Label>
                                                <Form.Select id="inputState" data-choices data-choices-sorting="true">
                                                    <option defaultValue="">Choose...</option>
                                                    <option>...</option>
                                                </Form.Select>
                                            </Col>
                                            <Col md={2}>
                                                <Form.Label htmlFor="inputZip">Zip</Form.Label>
                                                <Form.Control type="text" id="inputZip" placeholder="Zin code" />
                                            </Col>
                                            <Col className="col-12">
                                                <div className="form-check">
                                                    <Form.Check type="checkbox" id="gridCheck" />
                                                    <Form.Label className="form-check-label" htmlFor="gridCheck">
                                                        Check me out
                                                    </Form.Label>
                                                </div>
                                            </Col>
                                            <Col className="col-12">
                                                <div className="text-end">
                                                    <Button type="button" variant="primary">Sign in</Button>
                                                </div>
                                            </Col>
                                        </Form>
                                   
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<GutterCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row >
            </Tab.Container >
        </React.Fragment >
    )
}

export default FormGutter
