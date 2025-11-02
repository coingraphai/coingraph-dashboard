import React from 'react'
import { Card, Col, Nav, Row, Tab, OverlayTrigger, Tooltip } from 'react-bootstrap'

const BottomCardNavTabs = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Bottom Card Nav Tabs</h4>
                            <p className="text-muted mb-0">Use <code>card-footer-tabs</code> class to create the bottom card nav justify tab.</p>
                        </Card.Header>
                        <Tab.Container defaultActiveKey="bottomtabs-home">
                            <Card.Body>
                                <Tab.Content className="text-muted">
                                    <Tab.Pane eventKey="bottomtabs-home">
                                        <h5><i className="ri-home-3-line align-bottom me-1"></i> Home</h5>
                                        <p className="mb-2">
                                            On the note of consistency, color consistency is a MUST. If you’re not trying to create crazy contrast in your design, then a great idea would be for you to use a color palette throughout your entire design. It will subconsciously interest viewers and also is very pleasing to look at.
                                        </p>
                                        <p className="mb-0">
                                            Any bypasser will stop to see what you have to see, even if your design has nothing to do with them, for the simple fact that it is beautiful to look at.
                                        </p>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="bottomtabs-profile">
                                        <h5><i className="ri-user-2-line align-bottom me-1"></i> Profile</h5>
                                        <p className="mb-2">
                                            Just like in the image where we talked about using multiple fonts, you can see that the background in this graphic design is blurred. Whenever you put text on top of an image, it’s important that your viewers can understand the text, and sometimes that means applying a gaussian readable.
                                        </p>
                                        <p className="mb-0">
                                            A very bad quack might jinx zippy fowls. Few quips galvanized the mock jury box. Quick brown dogs jump over the lazy fox. The jay, pig, fox, zebra, and my wolves.
                                        </p>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="bottomtabs-messages">
                                        <h5><i className="ri-mail-line align-bottom me-1"></i> Messages</h5>
                                        <p className="mb-2">
                                            Blowzy red vixens fight for a quick jump. Joaquin Phoenix was gazed by MTV for luck. A wizard’s job is to vex chumps quickly in fog. Watch &quot;Jeopardy! &quot;, Alex Trebek&apos;s fun TV quiz game. Woven silk pyjamas exchanged for blue quartz. Brawny gods just flocked up to quiz and vex him.
                                        </p>
                                        <p className="mb-0">
                                            Big July earthquakes confound zany experimental vow. My girl wove six dozen plaid jackets before she quit. Six big devils from Japan quickly forgot how to waltz.
                                        </p>
                                    </Tab.Pane>
                                </Tab.Content>
                            </Card.Body>
                            <Card.Footer className="bg-transparent border-top">

                                <Nav as="ul" variant='pills' className="nav-justified card-footer-tabs fs-xl" role="tablist">
                                    <Nav.Item as="li">
                                        <OverlayTrigger
                                            placement="top"
                                            overlay={<Tooltip>Home</Tooltip>}
                                        >
                                            <Nav.Link eventKey="bottomtabs-home">
                                                <i className="ri-home-3-line"></i>
                                            </Nav.Link>
                                        </OverlayTrigger>
                                    </Nav.Item>

                                    <Nav.Item as="li">
                                        <OverlayTrigger
                                            placement="top"
                                            overlay={<Tooltip>Profile</Tooltip>}
                                        >
                                            <Nav.Link eventKey="bottomtabs-profile">
                                                <i className="ri-user-2-line"></i>
                                            </Nav.Link>
                                        </OverlayTrigger>
                                    </Nav.Item>

                                    <Nav.Item as="li">
                                        <OverlayTrigger
                                            placement="top"
                                            overlay={<Tooltip>Messages</Tooltip>}
                                        >
                                            <Nav.Link eventKey="bottomtabs-messages">
                                                <i className="ri-mail-line"></i>
                                            </Nav.Link>
                                        </OverlayTrigger>
                                    </Nav.Item>
                                </Nav>
                            </Card.Footer>
                        </Tab.Container>
                    </Card>
                </Col>
            </Row>

        </React.Fragment>
    )
}

export default BottomCardNavTabs