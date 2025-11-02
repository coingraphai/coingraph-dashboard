import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { ShadowsExample } from './UiUtilityCode'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const Shadows = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Shadows"
                                description="While shadows on components are disabled by default in Bootstrap and can be enabled via <code>$enable-shadows</code>, you can also quickly add or remove a shadow with our <code>box-shadow</code> utility classes. Includes support for <code>.shadow-none</code> and three default sizes (which have associated variables to match)."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="gy-3">
                                        <Col md={6}>
                                            <div className="shadow-none p-3 bg-light rounded">No shadow</div>
                                        </Col>
                                        <Col md={6}>
                                            <div className="shadow-sm p-3 bg-light rounded">Small shadow</div>
                                        </Col>
                                        <Col md={6}>
                                            <div className="shadow p-3 bg-light rounded">Regular shadow</div>
                                        </Col>
                                        <Col md={6}>
                                            <div className="shadow-lg p-3 bg-light rounded">Larger shadow</div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ShadowsExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default Shadows