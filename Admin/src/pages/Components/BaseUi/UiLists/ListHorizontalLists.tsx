import React from 'react';
import { Row, Col, Card, ListGroup, Tab } from 'react-bootstrap';
import { HorizontalListExample } from './UiListsCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const HorizontalLists = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Horizontal List"
                                description="Use <code>list-group-horizontal</code> class to change the layout of list group items from vertical to horizontal across all breakpoints."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <ListGroup horizontal className="mb-3">
                                            <ListGroup.Item>Inbox</ListGroup.Item>
                                            <ListGroup.Item>Work</ListGroup.Item>
                                            <ListGroup.Item>Shopping</ListGroup.Item>
                                        </ListGroup>
                                        <ListGroup horizontal className="justify-content-center mb-3">
                                            <ListGroup.Item>Inbox</ListGroup.Item>
                                            <ListGroup.Item>Work</ListGroup.Item>
                                            <ListGroup.Item>Shopping</ListGroup.Item>
                                        </ListGroup>
                                        <ListGroup horizontal className="justify-content-end">
                                            <ListGroup.Item>Inbox</ListGroup.Item>
                                            <ListGroup.Item>Work</ListGroup.Item>
                                            <ListGroup.Item>Shopping</ListGroup.Item>
                                        </ListGroup>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<HorizontalListExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default HorizontalLists;