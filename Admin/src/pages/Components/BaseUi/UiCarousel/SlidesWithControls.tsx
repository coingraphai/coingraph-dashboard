import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { ControlledSlide, Slides } from './Slides&Control'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';
import { SlideCodeExample, WithControlExample } from "./UiCarouselCode";

const SlidesWithControls = () => {
    return (
        <React.Fragment>
            <Row>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Slides Only"
                                description="Use<code> slide</code> class to set carousel with slides. Note the presence of the <code>d-block</code> and <code>w-100</code> class on carousel images to prevent browser default image alignment."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Slides />
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SlideCodeExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xl={6}>
                        <Card>
                            <AccordionsHeader
                                title="With Controls"
                                description={`Use <code>carousel-control-prev</code> and <code>carousel-control-next</code> class with &lt;button&gt; or &lt;a&gt; tag element to show carousel with control navigation.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ControlledSlide />
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<WithControlExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
            </Row>
        </React.Fragment >
    )
}

export default SlidesWithControls