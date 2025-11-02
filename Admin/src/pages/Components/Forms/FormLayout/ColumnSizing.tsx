import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { ColumnSizingCode} from './FormLayoutCode'

const ColumnSizing = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Column Sizing"
                                description="Use <code>col-sm-</code> class with required size value to set column size as per your requirement."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="g-3">
                                        <Col sm={6}>
                                            <Form.Control type="text" placeholder="Firstname" aria-label="First-Name" />
                                        </Col>
                                        <Col sm={6}>
                                            <Form.Control type="text" placeholder="Lastname" aria-label="Last-Name" />
                                        </Col>
                                        <Col sm={4}>
                                            <Form.Control type="text" placeholder="Email id" aria-label="admin@Themesdesign.com" />
                                        </Col>
                                        <Col sm={4}>
                                            <Form>
                                                <Form.Control type="password" placeholder="Password" aria-label="Password" autoComplete='off' />
                                            </Form>
                                        </Col>
                                        <Col sm={4}>
                                            <Form>
                                                <Form.Control type="password" placeholder="Confirm Password" aria-label="confirm-password" autoComplete='off' />
                                            </Form>
                                        </Col>
                                        <Col sm={7}>
                                            <Form.Control type="text" placeholder="City" aria-label="City" />
                                        </Col>
                                        <div className="col-sm">
                                            <Form.Control type="text" placeholder="State" aria-label="State" />
                                        </div>
                                        <div className="col-sm">
                                            <Form.Control type="text" placeholder="Zip" aria-label="Zip" />
                                        </div>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ColumnSizingCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default ColumnSizing