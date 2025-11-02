import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { BlockquoteColorExample } from './UiTypographyCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const BlockquoteBackground = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Blockquote Background Color"
                                description="Use <code>blockquote-</code> class with the below-mentioned color variation to set the blockquote background color."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="gy-4">
                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-primary rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Primary Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-secondary rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Secondary Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-success rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Success Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-info rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Info Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-danger rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Danger Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-warning rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Warning Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-dark rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Dark Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<BlockquoteColorExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default BlockquoteBackground;