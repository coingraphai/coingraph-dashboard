import React from 'react';
import { Button, Card, Col, OverlayTrigger, Row, Tooltip, Tab } from 'react-bootstrap';
import { TooltipsExample } from './UiGeneralCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const Tooltips = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Tooltips"
                                description="Tooltip example are available with following options, Directions are mirrored when using Bootstrap in RTL."
                            />

                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="hstack flex-wrap gap-2">
                                        <OverlayTrigger placement='top' overlay={<Tooltip id="tooltip-top"> Tooltip on Top. </Tooltip>}>
                                            <Button variant="light">Tooltip on top</Button>
                                        </OverlayTrigger>

                                        <OverlayTrigger placement='right' overlay={<Tooltip id="tooltip-right"> Tooltip on right. </Tooltip>}>
                                            <Button variant="light">Tooltip on right</Button>
                                        </OverlayTrigger>

                                        <OverlayTrigger placement='bottom' overlay={<Tooltip id="tooltip-bottom"> Tooltip on bottom. </Tooltip>}>
                                            <Button variant="light">Tooltip on bottom</Button>
                                        </OverlayTrigger>

                                        <OverlayTrigger placement='left' overlay={<Tooltip id="tooltip-left"> Tooltip on left. </Tooltip>}>
                                            <Button variant="light">Tooltip on left</Button>
                                        </OverlayTrigger>

                                        <OverlayTrigger placement='top' overlay={<Tooltip id="tooltip-top"> <em>Tooltip</em> <u>with</u> <b>HTML</b> </Tooltip>}>
                                            <Button variant="primary">Tooltip with HTML</Button>
                                        </OverlayTrigger>
                                    </div>
                                </ Tab.Pane>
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

export default Tooltips