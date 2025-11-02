import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap';
import { BlockquotesExample } from './UiTypographyCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const Blockquotes = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Blockquotes"
                                description={`Use <code>&lt;blockquote className="blockquote"&gt;</code> class for quoting blocks of content from another source within your document .`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xxl={6}>
                                            <div>
                                                <blockquote className="blockquote fs-md mb-0">
                                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
                                                    <footer className="blockquote-footer mt-0">Someone famous in <cite title="Source Title">Source Title</cite></footer>
                                                </blockquote>
                                            </div>
                                        </Col>
                                        <Col xxl={6}>
                                            <div className="mt-4 mt-lg-0">
                                                <blockquote className="blockquote blockquote-reverse fs-md mb-0">
                                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
                                                    <footer className="blockquote-footer mt-0">Someone famous in <cite title="Source Title">Source Title</cite></footer>
                                                </blockquote>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                   <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<BlockquotesExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default Blockquotes;