import React from 'react';
import { Card, Col, Dropdown, Row, Tab } from 'react-bootstrap';
import { DarkDropdownExample } from './UiDropdownCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const DarkDropdowns = () => {
    return (
        <React.Fragment>

            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Dark Dropdowns"
                                description="Use <code>dropdown-menu-dark</code> class onto an existing dropdown-menu to create dropdown items dark."
                            />

                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-3">
                                        <Dropdown>
                                            <Dropdown.Toggle variant="secondary">
                                                Dropdown button </Dropdown.Toggle>

                                            <Dropdown.Menu variant='dark'>
                                                <Dropdown.Item href="#" active> Action</Dropdown.Item>
                                                <Dropdown.Item href="#">Another action</Dropdown.Item>
                                                <Dropdown.Item href="#">Something else here</Dropdown.Item>
                                                <Dropdown.Divider />
                                                <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DarkDropdownExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default DarkDropdowns