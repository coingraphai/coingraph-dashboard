import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { LinkOpacityExample, LinkOpacityHoverExample } from './Linkscode'
import { Link } from 'react-router-dom'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion'

const LinkOpacityHover = () => {
    return (
        <React.Fragment>
            <Row>
                <Col lg={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Link Opacity"
                                description={`Change the alpha opacity of the link <code>rgba()</code> color value with utilities. Please be aware that changes to a color’s opacity can lead to links with <a href="https://getbootstrap.com/docs/5.3/getting-started/accessibility/#color-contrast" target="_blank"><em>insufficient</em> contrast</a>.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <p><Link className="link-opacity-10" to="#">Link opacity 10</Link></p>
                                        <p><Link className="link-opacity-25" to="#">Link opacity 25</Link></p>
                                        <p><Link className="link-opacity-50" to="#">Link opacity 50</Link></p>
                                        <p><Link className="link-opacity-75" to="#">Link opacity 75</Link></p>
                                        <p className="mb-0"><Link className="link-opacity-100" to="#">Link opacity 100</Link></p>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<LinkOpacityExample />} height={200} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
                <Col lg={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Link Opacity Hover"
                                description="You can even change the opacity level on hover."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <p><Link className="link-opacity-10-hover" to="#">Link hover opacity 10</Link></p>
                                        <p><Link className="link-opacity-25-hover" to="#">Link hover opacity 25</Link></p>
                                        <p><Link className="link-opacity-50-hover" to="#">Link hover opacity 50</Link></p>
                                        <p><Link className="link-opacity-75-hover" to="#">Link hover opacity 75</Link></p>
                                        <p className="mb-0"><Link className="link-opacity-100-hover" to="#">Link hover opacity 100</Link></p>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<LinkOpacityHoverExample />} height={195} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default LinkOpacityHover;