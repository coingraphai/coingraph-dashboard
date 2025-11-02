import React from 'react';
import { ProgressBar, Row, Col, Card, Tab } from 'react-bootstrap';
import { LabelExample, MultipleBarsExample } from './UiProgressCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const LabelBars = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Progress with Label"
                                description="Add labels to your progress bars by placing text within the progress-bar."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <ProgressBar now={25} label={`${25}%`} />
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<LabelExample />} height={110} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

                <Col xxl={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Multiple Bars"
                                description="Use <code>bg-</code> class to progress bar class with the below-mentioned color to change the appearance of individual progress bars."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <ProgressBar>
                                        <ProgressBar now={15} key={1} />
                                        <ProgressBar variant="success" now={30} key={2} />
                                        <ProgressBar variant="info" now={20} key={3} />
                                    </ProgressBar>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<MultipleBarsExample />} height={90} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default LabelBars;