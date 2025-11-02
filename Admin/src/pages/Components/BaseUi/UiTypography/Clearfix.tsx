import React from 'react';
import { Card, Col, Row, Button, Tab } from 'react-bootstrap';
import { ClearfixExample } from './UiTypographyCode';
import { AccordionsHeader, AccordionsCode } from '../UiAccordions/Accordion';

const Clearfix = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Clearfix"
                                description="Use <code>clearfix</code> class to clear/set floated content within a container."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="bg-light clearfix p-3">
                                        <Button variant='secondary' className="float-start">Example Button floated left</Button>
                                        <Button variant='success' className="float-end">Example Button floated right</Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ClearfixExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default Clearfix;