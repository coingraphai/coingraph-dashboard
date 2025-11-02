import React from 'react';
import { Card, Col, Dropdown, Row, Tab } from 'react-bootstrap';
import { AutoCloseDropdownExample } from './UiDropdownCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const AutoCloseBehavior = () => {
    return (
        <React.Fragment>

            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Auto Close Behavior"
                                description="By default, the dropdown menu is closed when clicking inside or outside the dropdown menu. You can use the <code>autoClose</code> option to change this behavior of the dropdown."
                            />

                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-3">
                                        <Dropdown>
                                            <Dropdown.Toggle variant="light">
                                                Default dropdown </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown autoClose='outside'>
                                            <Dropdown.Toggle variant="light">
                                                Clickable outside </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown autoClose='inside'>
                                            <Dropdown.Toggle variant="light">
                                                Clickable inside </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown autoClose={false}>
                                            <Dropdown.Toggle variant="light">
                                                Manual close </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AutoCloseDropdownExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default AutoCloseBehavior