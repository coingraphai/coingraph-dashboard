import React from 'react';
import { Card, Col, Dropdown, Row, Button, Tab } from 'react-bootstrap';
import { OptionDropdownExample } from './UiDropdownCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const DropdownOptions = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Dropdown Options"
                                description="Use <code>data-bs-offset</code> or <code>data-bs-reference</code> to change the position of the dropdown."
                            />

                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-3 me-1">
                                        <Dropdown>
                                            <Dropdown.Toggle variant="secondary">
                                                Offset </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#" active>Action</Dropdown.Item>
                                                <Dropdown.Item href="#">Another action</Dropdown.Item>
                                                <Dropdown.Item href="#">Something else here</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown bsPrefix='btn-group'>
                                            <Button variant="secondary">Reference</Button>
                                            <Dropdown.Toggle split variant="secondary" id="dropdown-split-basic">
                                                <span className="visually-hidden">Toggle Dropdown</span>
                                            </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                                <Dropdown.Divider />
                                                <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<OptionDropdownExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default DropdownOptions;