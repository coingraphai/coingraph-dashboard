import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Form, Row, Tab } from 'react-bootstrap'
import { MenuSizeCode } from './FormSelectCode'

const MenuSize = () => {
  return (
    <React.Fragment>
         <Tab.Container defaultActiveKey="Preview">             
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Menu Size"
                                description="Use <code>multiple</code> attribute to select multiple values and <code>size=&quot;your value&quot;</code> attribute to show a number of choice option within a select area."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <Row className="gy-4">
                                <Col lg={6}>
                                    <Form.Select multiple aria-label="multiple select example">
                                        <option defaultValue="Open this select menu (multiple select option)">Open this select menu (multiple select option)</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                    </Form.Select>
                                </Col>
                                <Col lg={6}>
                                    <Form.Select multiple aria-label="multiple select example">
                                        <option defaultValue="Open this select menu (select menu size)">Open this select menu (select menu size)</option>
                                        <option value="1">One</option>
                                        <option value="2">Two</option>
                                        <option value="3">Three</option>
                                        <option value="4">Four</option>
                                        <option value="5">Five</option>
                                    </Form.Select>
                                </Col>
                            </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<MenuSizeCode />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card >
                    </Col >
                </Row >
            </Tab.Container >
    </React.Fragment>
  )
}

export default MenuSize