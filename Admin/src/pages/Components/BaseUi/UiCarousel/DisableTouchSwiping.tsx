import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';
import { DarkVariantExample, DisableTouchExample } from "./UiCarouselCode";
import { DarkVariant, DisableTouch } from './Disable&Dark';

const DisableTouchSwiping = () => {
    return (
        <React.Fragment>
            <Row>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Disable Touch Swiping"
                                description='Carousels support swiping left/right on touchscreen devices to move between slides.
                                This can be disabled using the <code>data-bs-touch</code> attribute. The example below also does not include the
                                <code>data-bs-ride attribute</code> and has <code>data-bs-interval="false"</code> so it doesn’t autoplay.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <DisableTouch />
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DisableTouchExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Dark Variant"
                                description='Use <code>carousel-dark</code> class to the carousel for darker controls, indicators, and captions.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <DarkVariant />
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DarkVariantExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
            </Row>
        </React.Fragment>
    )
}

export default DisableTouchSwiping;