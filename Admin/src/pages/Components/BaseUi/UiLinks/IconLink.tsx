import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { IconLinkExample } from './Linkscode'
import { Link } from 'react-router-dom'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion'

const IconLink = () => {

    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Icon link"
                                description={`Take a regular <code>&lt;a&gt;</code> element, add <code>.icon-link</code>, and insert an icon on either the left or right of your link text. The icon is automatically sized, placed, and colored.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="hstack gap-4">
                                        <Link className="icon-link" to="#">
                                            <i className="bi bi-box-seam align-baseline"></i> Icon link
                                        </Link>

                                        <Link className="icon-link" to="#">
                                            Icon link <i className="bi bi-arrow-right"></i>
                                        </Link>

                                        <Link className="icon-link icon-link-hover" to="#">
                                            Icon link <i className="bi bi-arrow-right"></i>
                                        </Link>
                                        <Link className="icon-link icon-link-hover" style={{ transform: "translate3d(0, -.125rem, 0)" }} to="#">
                                            <i className="bi bi-clipboard"></i> Icon link
                                        </Link>
                                        <Link className="icon-link icon-link-hover" style={{ transform: "color 0.5s ease-in-out" }} to="#">

                                            Icon link <i className="bi bi-arrow-right"></i>
                                        </Link>
                                        <Link className="icon-link icon-link-hover link-success text-decoration-underline link-underline-success link-underline-opacity-25" to="#">
                                            Icon link <i className="bi bi-arrow-right"></i>
                                        </Link>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<IconLinkExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default IconLink