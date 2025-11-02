import React from "react";
import { Card, Col, Row, Tab, Badge } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { DefaultBadgesExample, RoundedPillBadgesExample, SubtleBadgesExample, RoundedPillBadgeswithsubtleeffectExample } from "../UiBadges/BadgesCode";

const DefaultBadges = () => {
    return (
        <React.Fragment>
            <Row>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Default Badges"
                                description="Use the <code>badge</code> class to set a default badge."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Badge bg="primary">Primary</Badge>
                                        <Badge bg="secondary">Secondary</Badge>
                                        <Badge bg="success">Success</Badge>
                                        <Badge bg="info">Info</Badge>
                                        <Badge bg="warning">Warning</Badge>
                                        <Badge bg="danger">Danger</Badge>
                                        <Badge bg="dark">Dark</Badge>
                                        <Badge bg="light" className=" text-body">Light</Badge>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DefaultBadgesExample />} height={175} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Rounded Pill Badges"
                                description="Use the <code>rounded-pill</code> class to make badges more rounded with a larger border-radius."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Badge pill bg="primary">Primary</Badge>
                                        <Badge pill bg="secondary">Secondary</Badge>
                                        <Badge pill bg="success">Success</Badge>
                                        <Badge pill bg="info">Info</Badge>
                                        <Badge pill bg="warning">Warning</Badge>
                                        <Badge pill bg="danger">Danger</Badge>
                                        <Badge pill bg="dark">Dark</Badge>
                                        <Badge pill bg="light" className="text-body">Light</Badge>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<RoundedPillBadgesExample />} height={175} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
            </Row>

            <Row>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Subtle Badges"
                                description="Use the <code>badge-subtle-</code> class with the below-mentioned variation to create a subtle badge."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Badge text="primary" bg="primary-subtle">Primary</Badge>
                                        <Badge text="secondary" bg="secondary-subtle">Secondary</Badge>
                                        <Badge text="success" bg="success-subtle">Success</Badge>
                                        <Badge text="info" bg="info-subtle">Info</Badge>
                                        <Badge text="warning" bg="warning-subtle">Warning</Badge>
                                        <Badge text="danger" bg="danger-subtle">Danger</Badge>
                                        <Badge text="dark" bg="dark-subtle">Dark</Badge>
                                        <Badge text="light" bg="light-subtle" className=" text-body">Light</Badge>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SubtleBadgesExample />} height={175} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Rounded Pill Badges with subtle effect"
                                description="Use the <code>rounded-pill badge-subtle-</code> class with the below-mentioned variation to create a badge more rounded with a soft background."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Badge pill text="primary" bg="primary-subtle">Primary</Badge>
                                        <Badge pill text="secondary" bg="secondary-subtle">Secondary</Badge>
                                        <Badge pill text="success" bg="success-subtle">Success</Badge>
                                        <Badge pill text="info" bg="info-subtle">Info</Badge>
                                        <Badge pill text="warning" bg="warning-subtle">Warning</Badge>
                                        <Badge pill text="danger" bg="danger-subtle">Danger</Badge>
                                        <Badge pill text="dark" bg="dark-subtle">Dark</Badge>
                                        <Badge pill text="light" bg="light-subtle" className=" text-body">Light</Badge>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<RoundedPillBadgeswithsubtleeffectExample />} height={175} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
            </Row>
        </React.Fragment >
    );
}

export default DefaultBadges;