import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';
import { WithIndicatorExample, WithCaptionExample } from "./UiCarouselCode";
import { Indicators, Captions } from './Indicators&Captions';

const IndicatorsCaptions = () => {
    return (
        <React.Fragment>
            <Row>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xl={6}>
                        <Card>
                            <AccordionsHeader
                                title="with Indicators"
                                description={`Use <code>carousel-indicators</code> class with &lt;ol&gt; element to show carousel with indicators.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Indicators />
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<WithIndicatorExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xl={6}>
                        <Card>
                            <AccordionsHeader
                                title="with Captions"
                                description="Use <code>carousel-caption</code> class to add captions to the carousel."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Captions />
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<WithCaptionExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
            </Row>
        </React.Fragment>
    )
}

export default IndicatorsCaptions