import React from 'react'
import { Card, Col, Nav, Row, Tab } from 'react-bootstrap'

const BorderTopNav = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Border Top Nav</h4>
                            <p className="text-muted mb-0">Use <code>nav-border-top</code> class to create nav tabs with border at top.</p>
                        </Card.Header>
                        <Card.Body>
                            <Tab.Container defaultActiveKey="nav-border-top-settings">
                                <Nav as="ul" variant="tabs" className="nav-border-top nav-border-top-primary mb-3" role="tablist">
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="nav-border-top-home">
                                            Home
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="nav-border-top-profile">
                                            Profile
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="nav-border-top-messages">
                                            Messages
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="nav-border-top-settings">
                                            Settings
                                        </Nav.Link>
                                    </Nav.Item>
                                </Nav>
                                <Tab.Content className="text-muted">
                                    <Tab.Pane eventKey="nav-border-top-home">
                                        <div className="d-flex">
                                            <div className="flex-shrink-0">
                                                <i className="ri-checkbox-circle-line text-success"></i>
                                            </div>
                                            <div className="flex-grow-1 ms-2">
                                                Trust fund seitan letterpress, keytar raw denim keffiyeh etsy art party before they sold out master cleanse gluten-free squid scenester freegan cosby sweater. Fanny pack portland seitan DIY, art party locavore wolf cliche high life echo park Austin. Cred vinyl keffiyeh DIY salvia PBR.
                                                <div className="mt-2">
                                                    <a href="#!" className="btn btn-link">Read More <i className="ri-arrow-right-line ms-1 align-middle"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="nav-border-top-profile">
                                        <div className="d-flex">
                                            <div className="flex-shrink-0">
                                                <i className="ri-checkbox-circle-line text-success"></i>
                                            </div>
                                            <div className="flex-grow-1 ms-2">
                                                When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown.
                                                <div className="mt-2">
                                                    <a href="#!" className="btn btn-link">Read More <i className="ri-arrow-right-line ms-1 align-middle"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="nav-border-top-messages">
                                        <div className="d-flex">
                                            <div className="flex-shrink-0">
                                                <i className="ri-checkbox-circle-line text-success"></i>
                                            </div>
                                            <div className="flex-grow-1 ms-2">
                                                Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney&apos;s organic lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth PBR banksy irony.
                                                <div className="mt-2">
                                                    <a href="#!" className="btn btn-link">Read More <i className="ri-arrow-right-line ms-1 align-middle"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="nav-border-top-settings">
                                        <div className="d-flex">
                                            <div className="flex-shrink-0">
                                                <i className="ri-checkbox-circle-line text-success"></i>
                                            </div>
                                            <div className="flex-grow-1 ms-2">
                                                when darkness overspreads my eyes, and heaven and earth seem to dwell in my soul and absorb its power, like the form of a beloved mistress, then I often think with longing, Oh, would I could describe these conceptions, could impress upon paper all that is living so full and warm within me, that it might be the.
                                                <div className="mt-2">
                                                    <a href="#!" className="btn btn-link">Read More <i className="ri-arrow-right-line ms-1 align-middle"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                </Tab.Content>
                            </Tab.Container>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default BorderTopNav