import React from "react";
import { Card, Col, Row, Tab, Badge, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { ButtonPositionBadgesExample, BadgesWithButtonExample, BadgeswithHeadingExample } from "../UiBadges/BadgesCode";


const BadgesButtonPosition = () => {
    return (
        <React.Fragment>
            <Row>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Button Position Badges"
                                description="Use the below utilities to modify a badge and position it in the corner of a link or button."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-3">
                                        <Button type="button" variant="primary" className="position-relative">
                                            Mails <Badge pill bg="success" className="position-absolute top-0 start-100 translate-middle">+99
                                                <span className="visually-hidden">unread messages</span></Badge>
                                        </Button>

                                        <Button type="button" variant="light" className="position-relative">
                                            Alerts <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle border border-light rounded-circle p-1"><span className="visually-hidden">unread messages</span></Badge>
                                        </Button>

                                        <Button type="button" variant="primary" className="position-relative p-0 avatar-xs rounded">
                                            <span className="avatar-title bg-transparent">
                                                <i className="bx bxs-envelope"></i>
                                            </span>
                                            <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle border border-light rounded-circle p-1"><span className="visually-hidden">unread messages</span></Badge>
                                        </Button>

                                        <Button type="button" variant="light" className="position-relative p-0 avatar-xs rounded-circle">
                                            <span className="avatar-title bg-transparent text-reset">
                                                <i className="bx bx-menu"></i>
                                            </span>
                                            <Badge bg="success" className="position-absolute top-0 start-100 translate-middle border border-light rounded-circle p-1"><span className="visually-hidden">unread messages</span></Badge>
                                        </Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ButtonPositionBadgesExample />} height={175} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
                <Tab.Container defaultActiveKey="Preview">
                    <Col xxl={6}>
                        <Card>
                            <AccordionsHeader
                                title="Badges With Button"
                                description="Badges can be used as part of buttons to provide a counter."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex flex-wrap gap-2">
                                        <Button variant="primary" type="button">
                                            Notifications <Badge bg="success" className="ms-1">4</Badge>
                                        </Button>
                                        <Button variant="success" type="button">
                                            Messages <Badge bg="danger" className="ms-1">2</Badge>
                                        </Button>
                                        <Button variant="outline-secondary" type="button">
                                            Draft <Badge bg="success" className="ms-1">2</Badge>
                                        </Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<BadgesWithButtonExample />} height={175} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Tab.Container>
            </Row>

            <Tab.Container defaultActiveKey="Preview">
                <Col xxl={12}>
                    <Card>
                        <AccordionsHeader
                            title="Badges with Heading"
                            description="Example of the badge used in the HTML Heading."
                        />
                        <Tab.Content as={Card.Body}>
                            <Tab.Pane eventKey="Preview">
                                <h1>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h1>
                                <h2>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h2>
                                <h3>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h3>
                                <h4>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h4>
                                <h5>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h5>
                                <h6 className="mb-0">Example heading <Badge bg="secondary" className="align-middle">New</Badge></h6>
                            </Tab.Pane>
                            <Tab.Pane eventKey="HTML">
                                <AccordionsCode accordionscodes={<BadgeswithHeadingExample />} height={175} />
                            </Tab.Pane>
                        </Tab.Content>
                    </Card>
                </Col>
            </Tab.Container>


        </React.Fragment>
    );
}

export default BadgesButtonPosition;