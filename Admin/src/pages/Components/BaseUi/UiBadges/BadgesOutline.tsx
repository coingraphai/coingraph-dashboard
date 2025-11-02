import React from "react";
import { Card, Col, Row, Tab, Badge } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { OutlineBadgesExample, OutlinePillBadgesExample, SubtleBorderBadgesExample, GradientBadgesExample } from "../UiBadges/BadgesCode";


const BadgesOutline = () => {
    return (
        <React.Fragment>

            <Row>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Outline Badges"
                                description="Use the <code>bg-body-secondary</code>, <code>border</code> <code>border-*</code>, <code>text-*</code> class with the below-mentioned variation to create a badge with the outline."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Badge bg="body-secondary" text="primary" className="border border-primary">Primary</Badge>
                                        <Badge bg="body-secondary" text="secondary" className="border border-secondary">Secondary</Badge>
                                        <Badge bg="body-secondary" text="success" className="border border-success">Success</Badge>
                                        <Badge bg="body-secondary" text="info" className="border border-info">Info</Badge>
                                        <Badge bg="body-secondary" text="warning" className="border border-warning">Warning</Badge>
                                        <Badge bg="body-secondary" text="danger" className="border border-danger">Danger</Badge>
                                        <Badge bg="body-secondary" className="border border-dark text-body">Dark</Badge>
                                        <Badge bg="body-secondary" className="border border-light text-body">Light</Badge>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<OutlineBadgesExample />} height={175} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Outline Pill Badges"
                                description="Use the <code>rounded-pill</code> class with the below-mentioned variation to create a outline Pill badge."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Badge pill bg="body-secondary" text="primary" className="border border-primary">Primary</Badge>
                                        <Badge pill bg="body-secondary" text="secondary" className="border border-secondary">Secondary</Badge>
                                        <Badge pill bg="body-secondary" text="success" className="border border-success">Success</Badge>
                                        <Badge pill bg="body-secondary" text="info" className="border border-info">Info</Badge>
                                        <Badge pill bg="body-secondary" text="warning" className="border border-warning">Warning</Badge>
                                        <Badge pill bg="body-secondary" text="danger" className="border border-danger">Danger</Badge>
                                        <Badge pill bg="body-secondary" className="border border-dark text-body">Dark</Badge>
                                        <Badge pill bg="body-secondary" className="border border-light text-body">Light</Badge>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<OutlinePillBadgesExample />} height={175} />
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
                                title="Subtle Border Badges"
                                description="Use the <code>badge-border</code> and <code>badge-subtle-</code> with below mentioned modifier classes to make badges with border & subtle background."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Badge bg="primary-subtle" text="primary" className="badge-border">Primary</Badge>
                                        <Badge bg="secondary-subtle" text="secondary" className="badge-border">Secondary</Badge>
                                        <Badge bg="success-subtle" text="success" className="badge-border">Success</Badge>
                                        <Badge bg="danger-subtle" text="danger" className="badge-border">Danger</Badge>
                                        <Badge bg="warning-subtle" text="warning" className="badge-border">Warning</Badge>
                                        <Badge bg="info-subtle" text="info" className="badge-border">Info</Badge>
                                        <Badge bg="dark-subtle" className="badge-border text-body">Dark</Badge>
                                        <Badge bg="light-subtle" className="badge-border text-body">Light</Badge>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SubtleBorderBadgesExample />} height={175} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Gradient Badges"
                                description="Use the <code>badge-gradient-*</code> class to create a gradient styled badge."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Badge className="badge-gradient-primary">Primary</Badge>
                                        <Badge className="badge-gradient-secondary">Secondary</Badge>
                                        <Badge className="badge-gradient-success">Success</Badge>
                                        <Badge className="badge-gradient-danger">Danger</Badge>
                                        <Badge className="badge-gradient-warning">Warning</Badge>
                                        <Badge className="badge-gradient-info">Info</Badge>
                                        <Badge className="badge-gradient-dark">Dark</Badge>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<GradientBadgesExample />} height={175} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
            </Row>
        </React.Fragment>
    );
}

export default BadgesOutline;