import React from 'react';
import { Button, Card, Col, OverlayTrigger, Row, Tooltip, Tab } from 'react-bootstrap';
import { TooltipsExample } from './UiGeneralCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const TooltipsCustomColors = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Tooltips Custom Colors"
                                description={`Use the <code>data-bs-custom-class="*-tooltip" </code> attributes to make a custom tooltip colors.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="hstack flex-wrap gap-2">
                                        <OverlayTrigger placement='top' overlay={<Tooltip id="tooltip-top" > Primary Tooltip </Tooltip>}>
                                            <Button variant="primary">Primary Tooltip</Button>
                                        </OverlayTrigger>

                                        <OverlayTrigger placement='right' overlay={<Tooltip id="tooltip-right"> Secondary Tooltip </Tooltip>}>
                                            <Button variant="secondary">Secondary Tooltip</Button>
                                        </OverlayTrigger>

                                        <OverlayTrigger placement='bottom' overlay={<Tooltip id="tooltip-bottom"> Success Tooltip </Tooltip>}>
                                            <Button variant="success">Success Tooltip</Button>
                                        </OverlayTrigger>

                                        <OverlayTrigger placement='left' overlay={<Tooltip id="tooltip-left"> Danger Tooltip </Tooltip>}>
                                            <Button variant="danger">Danger Tooltip</Button>
                                        </OverlayTrigger>

                                        <OverlayTrigger placement='top' overlay={<Tooltip id="tooltip-top">Info Tooltip</Tooltip>}>
                                            <Button variant="info">Info Tooltip</Button>
                                        </OverlayTrigger>
                                        <OverlayTrigger placement='left' overlay={<Tooltip id="tooltip-left"> Warning Tooltip</Tooltip>}>
                                            <Button variant="warning">Warning Tooltip</Button>
                                        </OverlayTrigger>

                                        <OverlayTrigger placement='top' overlay={<Tooltip id="tooltip-top">Dark Tooltip</Tooltip>}>
                                            <Button variant="dark">Dark Tooltip</Button>
                                        </OverlayTrigger>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TooltipsExample />} height={250} />
                                </Tab.Pane>

                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default TooltipsCustomColors