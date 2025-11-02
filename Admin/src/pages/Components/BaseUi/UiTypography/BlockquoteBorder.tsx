import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { BlockquoteBorderColorExample } from './UiTypographyCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const BlockquoteBorder = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Blockquote Border Color"
                                description="Use <code>blockquote-outline</code> class to set blockquote border color."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="gy-4">

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-outline blockquote-primary rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Outline Primary Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-outline blockquote-secondary rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Outline Secondary Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-outline blockquote-success rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Outline Success Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-outline blockquote-info rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Outline Info Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-outline blockquote-danger rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Outline Danger Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-outline blockquote-warning rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Outline Warning Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>

                                        <Col xl={4} md={6}>
                                            <blockquote className="blockquote custom-blockquote blockquote-outline blockquote-dark rounded mb-0">
                                                <p className="mb-2">Custom Blockquote Outline Dark Example</p>
                                                <footer className="blockquote-footer mt-0">Angie Burt <cite title="Source Title">Designer</cite></footer>
                                            </blockquote>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<BlockquoteBorderColorExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default BlockquoteBorder