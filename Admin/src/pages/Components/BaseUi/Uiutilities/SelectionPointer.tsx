import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom';
import { TextSelectionExample, PointerEventsExample } from './UiUtilityCode'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const SelectionPointer = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Text Selection"
                                description="Use <code>user-select-all</code>, <code>user-select-auto</code>, or <code>user-select-none</code> class to the content which is selected when the user interacts with it."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <p className="user-select-all">This paragraph will be entirely selected when clicked by the user.</p>
                                        <p className="user-select-auto">This paragraph has default select behavior.</p>
                                        <p className="user-select-none mb-0">This paragraph will not be selectable when clicked by the user.</p>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TextSelectionExample />} height={125} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Pointer Events"
                                description="Use <code>pe-none</code> class to prevent and <code>pe-auto</code> class to add element interactions respectively."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <p><Link to="#" className="text-success pe-none" tabIndex={-1}>This link</Link> can not be clicked.</p>
                                        <p><Link to="#" className="text-success pe-auto">This link</Link> can be clicked (this is default behavior).</p>
                                        <p className="pe-none mb-0"><Link to="#" className="text-success" tabIndex={-1}>This link</Link> can not be clicked because the <code>pointer-events</code> property is inherited from its parent. However, <Link to="#" className="pe-auto">this link</Link> has a <code>pe-auto</code> class and can be clicked.</p>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<PointerEventsExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default SelectionPointer