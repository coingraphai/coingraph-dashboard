import React from 'react';
import { Card, Col, Dropdown, Row, Tab } from 'react-bootstrap';
import { AlignDropdownExample } from './UiDropdownCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const Alignmentoptions = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Alignment Options"
                                description="Dropdown demo with various <code>dropdown alignment</code> options."
                            />

                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-3">
                                        <Dropdown>
                                            <Dropdown.Toggle variant="secondary">
                                                Dropdown </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#" active>Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown align='end'>
                                            <Dropdown.Toggle variant="secondary">
                                                Right-aligned menu </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#" active>Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown align='end'>
                                            <Dropdown.Toggle variant="secondary">
                                                Left-aligned, right-aligned lg </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#" active>Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown>
                                            <Dropdown.Toggle variant="secondary">
                                                Right-aligned, left-aligned lg </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#" active>Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown drop='start'>
                                            <Dropdown.Toggle variant="secondary">
                                                Dropstart </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#" active>Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown drop='end'>
                                            <Dropdown.Toggle variant="secondary">
                                                Dropend </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#" active>Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>

                                        <Dropdown drop='up'>
                                            <Dropdown.Toggle variant="secondary">
                                                Dropup </Dropdown.Toggle>

                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#" active>Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                                <Dropdown.Item href="#">Menu item</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AlignDropdownExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default Alignmentoptions