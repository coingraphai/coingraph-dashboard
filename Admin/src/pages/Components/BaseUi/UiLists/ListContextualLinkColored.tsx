import React from 'react';
import { Row, Col, Card, ListGroup, Tab } from 'react-bootstrap';
import { ContextualClassExample, ContextualLinkExample } from './UiListsCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const ContextualLinkColored = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Contextual Classes"
                                description="Use contextual classes to style list items with a stateful background and color."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ListGroup>
                                        <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
                                        <ListGroup.Item variant="primary">A simple primary list group item</ListGroup.Item>
                                        <ListGroup.Item variant="secondary">A simple secondary list group item</ListGroup.Item>
                                        <ListGroup.Item variant="success">A simple success list group item</ListGroup.Item>
                                        <ListGroup.Item variant="danger">A simple danger list group item</ListGroup.Item>
                                        <ListGroup.Item variant="warning">A simple warning list group item</ListGroup.Item>
                                        <ListGroup.Item variant="info">A simple info list group item</ListGroup.Item>
                                        <ListGroup.Item variant="light">A simple light list group item</ListGroup.Item>
                                        <ListGroup.Item variant="dark">A simple dark list group item</ListGroup.Item>
                                    </ListGroup>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ContextualClassExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>

                    </Tab.Container>
                </Col>

                <Col xl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Contextual Classes with Link"
                                description="Contextual classes also work with <code>.list-group-item-action</code>. Note the addition of the hover styles here not present in the previous example."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="live-preview">
                                        <ListGroup>
                                            <ListGroup.Item as='a' className="list-group-item-action">A simple default list group item</ListGroup.Item>
                                            <ListGroup.Item as='a' className="list-group-item-action list-group-item-primary">A simple primary list group item</ListGroup.Item>
                                            <ListGroup.Item as='a' className="list-group-item-action list-group-item-secondary">A simple secondary list group item</ListGroup.Item>
                                            <ListGroup.Item as='a' className="list-group-item-action list-group-item-success">A simple success list group item</ListGroup.Item>
                                            <ListGroup.Item as='a' className="list-group-item-action list-group-item-danger">A simple danger list group item</ListGroup.Item>
                                            <ListGroup.Item as='a' className="list-group-item-action list-group-item-warning">A simple warning list group item</ListGroup.Item>
                                            <ListGroup.Item as='a' className="list-group-item-action list-group-item-info">A simple info list group item</ListGroup.Item>
                                            <ListGroup.Item as='a' className="list-group-item-action list-group-item-light">A simple light list group item</ListGroup.Item>
                                            <ListGroup.Item as='a' className="list-group-item-action list-group-item-dark">A simple dark list group item</ListGroup.Item>
                                        </ListGroup>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ContextualLinkExample />} height={248} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

            </Row>
        </React.Fragment>
    )
}

export default ContextualLinkColored;