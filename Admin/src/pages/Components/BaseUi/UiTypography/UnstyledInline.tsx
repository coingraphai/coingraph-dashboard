import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { UnstyleListExample, InlineListExample } from './UiTypographyCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const UnstyledInline = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Card>
                        <Tab.Container defaultActiveKey="Preview">
                            <AccordionsHeader
                                title="Unstyled List"
                                description="Use <code>list-unstyled</code> class Remove the default list-style and left margin on list
                                items (immediate children only). <strong>This only applies to immediate
                                    children list items</strong>, meaning you will need to add the class
                                for any nested lists."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <ul className="list-unstyled mb-0">
                                            <li>Integer molestie lorem at massa</li>
                                            <li>Nulla volutpat aliquam velit
                                                <ul>
                                                    <li>Phasellus iaculis neque</li>
                                                    <li>Purus sodales ultricies</li>
                                                    <li>Vestibulum laoreet porttitor sem</li>
                                                </ul>
                                            </li>
                                            <li>Faucibus porta lacus fringilla vel</li>
                                        </ul>
                                    </div>

                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<UnstyleListExample />} height={140} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Card>

                    <Card>
                        <Tab.Container defaultActiveKey="Preview">
                            <AccordionsHeader
                                title="Inline List"
                                description="Use <code>list-inline</code> and
                                <code>list-inline-item</code> class combination to remove a list’s bullets and apply some light margin."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ul className="list-inline mb-0">
                                        <li className="list-inline-item">Lorem ipsum</li>
                                        <li className="list-inline-item">Phasellus iaculis</li>
                                        <li className="list-inline-item">Nulla volutpat</li>
                                    </ul>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<InlineListExample />} height={140} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Card>
                </Col>
            </Row>
        </React.Fragment >
    )
}

export default UnstyledInline;