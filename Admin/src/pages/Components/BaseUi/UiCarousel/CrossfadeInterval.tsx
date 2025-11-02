import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';
import { CrossFadeExample, InduvidualIntervalExample } from "./UiCarouselCode";
import { CrossfadeAnimation, IndividualInterval } from './Crossfade&Individual';

const CrossfadeInterval = () => {
    return (
        <React.Fragment>
            <Row>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Crossfade Animation"
                                description="Use <code>carousel-fade</code> class to the carousel to animate slides with a fade transition instead of a slide."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <CrossfadeAnimation />
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CrossFadeExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Individual carousel-item Interval"
                                description='Use <code>data-bs-interval=" "</code> to a carousel-item to change the amount of time to delay between automatically cycling to the next item.'
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <IndividualInterval />
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<InduvidualIntervalExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
            </Row>
        </React.Fragment>
    )
}

export default CrossfadeInterval