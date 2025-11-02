import React from 'react'
import { Card, Col, Nav, Row, Tab, Image } from 'react-bootstrap';

// import Images
import smallImg4 from 'assets/images/small/img-4.jpg'
import smallImg5 from 'assets/images/small/img-5.jpg'
import smallImg6 from 'assets/images/small/img-6.jpg'
import smallImg7 from 'assets/images/small/img-7.jpg'

const VerticalCardTab = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Vertical Nav Tabs</h4>
                            <p className="text-muted mb-0">Use <code>flex-column</code> class to create Vertical nav tabs.</p>
                        </Card.Header>
                        <Card.Body>
                            <Tab.Container defaultActiveKey="v-pills-home-tab">
                                <Row>
                                    <Col md={3}>
                                        <Nav variant="pills" className="flex-column text-center" id="v-pills-tab" aria-orientation="vertical" >
                                            <Nav.Link eventKey="v-pills-home-tab" className="mb-2" id="v-pills-home-tab" >
                                                Home
                                            </Nav.Link>
                                            <Nav.Link eventKey="v-pills-profile-tab" className="mb-2" id="v-pills-profile-tab" >
                                                Profile
                                            </Nav.Link>
                                            <Nav.Link eventKey="v-pills-messages-tab" className="mb-2" id="v-pills-messages-tab" >
                                                Messages
                                            </Nav.Link>
                                            <Nav.Link eventKey="v-pills-settings-tab" id="v-pills-settings-tab" >
                                                Settings
                                            </Nav.Link>
                                        </Nav>
                                    </Col>
                                    <Col md={9}>
                                        <Tab.Content className="text-muted mt-4 mt-md-0" id="v-pills-tabContent">
                                            <Tab.Pane eventKey="v-pills-home-tab">
                                                <div className="d-flex mb-2">
                                                    <div className="flex-shrink-0">
                                                        <Image src={smallImg4} alt="" width="150" className="rounded" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <p className="mb-0">You always want to make sure that your fonts work well together and try to limit the number of fonts you use to three or less. Experiment and play around with the fonts that you already have in the software you’re working with reputable font websites.</p>
                                                    </div>
                                                </div>
                                                <p className="mb-0">
                                                    This may be the most commonly encountered tip I received from the designers I spoke with. They highly encourage that you use different fonts in one design, but do not over-exaggerate and go overboard.
                                                </p>
                                            </Tab.Pane>
                                            <Tab.Pane eventKey="v-pills-profile-tab">
                                                <div className="d-flex mb-2">
                                                    <div className="flex-shrink-0">
                                                        <Image src={smallImg5} alt="" width="150" className="rounded" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <p className="mb-0"> I also decreased the transparency in the text so that the mountains come through the text, bringing the quote truly to life. Make sure that the placement of your text is pleasing to look at, and you try to achieve symmetry for this effect.</p>
                                                    </div>
                                                </div>
                                                <p className="mb-0">
                                                    You've probably heard that opposites attract. The same is true for fonts. Don't be afraid to combine font styles that are different but complementary. You can always play around with the text that is overlaid on an image.
                                                </p>
                                            </Tab.Pane>
                                            <Tab.Pane eventKey="v-pills-messages-tab">
                                                <div className="d-flex mb-2">
                                                    <div className="flex-shrink-0">
                                                        <Image src={smallImg6} alt="" width="150" className="rounded" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <p className="mb-0">In this image, you can see that the line height has been reduced significantly, and the size was brought up exponentially. Experiment and play around with the fonts that you already have in the software you’re working with reputable font websites.</p>
                                                    </div>
                                                </div>
                                                <p className="mb-0">
                                                    They highly encourage that you use different fonts in one design, but do not over-exaggerate and go overboard This may be the most commonly encountered tip I received from the designers I spoke with.
                                                </p>
                                            </Tab.Pane>
                                            <Tab.Pane eventKey="v-pills-settings-tab">
                                                <div className="d-flex mb-2">
                                                    <div className="flex-shrink-0">
                                                        <Image src={smallImg7} alt="" width="150" className="rounded" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <p className="mb-0">When designing, the goal is to draw someone’s attention and portray to them what you’re trying to say. You can make a big statement by using little tricks, like this one. Use contrasting fonts. you can use a bold sanserif font with a cursive.</p>
                                                    </div>
                                                </div>
                                                <p className="mb-0">
                                                    If you’re using multiple elements, make sure that your principal object is larger than the others, as the eye of your viewer will automatically be drawn to the larger of the two objects.
                                                </p>
                                            </Tab.Pane>
                                        </Tab.Content>
                                    </Col>
                                </Row>
                            </Tab.Container>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xxl={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Custom Tabs Bordered</h4>
                            <p className="text-muted mb-0">Use <code>nav-tabs-custom</code> class to create custom tabs with borders.</p>
                        </Card.Header>
                        <Tab.Container defaultActiveKey="home1">
                            <Card.Body>
                                <Nav as="ul" className="nav nav-tabs nav-tabs-custom nav-success mb-3" role="tablist">
                                    <li className="nav-item">
                                        <Nav.Link eventKey="home1">
                                            Home
                                        </Nav.Link>
                                    </li>
                                    <li className="nav-item">
                                        <Nav.Link eventKey="profile1">
                                            Profile
                                        </Nav.Link>
                                    </li>
                                    <li className="nav-item">
                                        <Nav.Link eventKey="messages1">
                                            Messages
                                        </Nav.Link>
                                    </li>
                                    <li className="nav-item">
                                        <Nav.Link eventKey="settings1">
                                            Settings
                                        </Nav.Link>
                                    </li>
                                </Nav>
                                <Tab.Content className="text-muted">
                                    <Tab.Pane eventKey="home1">
                                        <div className="d-flex">
                                            <div className="flex-shrink-0">
                                                <i className="ri-checkbox-multiple-blank-fill text-success"></i>
                                            </div>
                                            <div className="flex-grow-1 ms-2">
                                                Trust fund seitan letterpress, keytar raw denim keffiyeh etsy art party before they sold out master cleanse gluten-free squid scenester freegan cosby sweater. Fanny pack portland seitan DIY, art party locavore wolf cliche high life echo park Austin. Cred vinyl keffiyeh DIY salvia PBR.
                                                <div className="mt-2">
                                                    <a href="#!" className="btn btn-sm btn-subtle-primary">Read More <i className="ri-arrow-right-line ms-1 align-middle"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="profile1">
                                        <div className="d-flex">
                                            <div className="flex-shrink-0">
                                                <i className="ri-checkbox-multiple-blank-fill text-success"></i>
                                            </div>
                                            <div className="flex-grow-1 ms-2">
                                                When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown.
                                                <div className="mt-2">
                                                    <a href="#!" className="btn btn-sm btn-subtle-primary">Read More <i className="ri-arrow-right-line ms-1 align-middle"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="messages1">
                                        <div className="d-flex">
                                            <div className="flex-shrink-0">
                                                <i className="ri-checkbox-multiple-blank-fill text-success"></i>
                                            </div>
                                            <div className="flex-grow-1 ms-2">
                                                Etsy mixtape wayfarers, ethical wes anderson tofu before they sold out mcsweeney's organic lomo retro fanny pack lo-fi farm-to-table readymade. Messenger bag gentrify pitchfork tattooed craft beer, iphone skateboard locavore carles etsy salvia banksy hoodie helvetica. DIY synth PBR banksy irony.
                                                <div className="mt-2">
                                                    <a href="#!" className="btn btn-sm btn-subtle-primary">Read More <i className="ri-arrow-right-line ms-1 align-middle"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="settings1">
                                        <div className="d-flex">
                                            <div className="flex-shrink-0">
                                                <i className="ri-checkbox-multiple-blank-fill text-success"></i>
                                            </div>
                                            <div className="flex-grow-1 ms-2">
                                                when darkness overspreads my eyes, and heaven and earth seem to dwell in my soul and absorb its power, like the form of a beloved mistress, then I often think with longing, Oh, would I could describe these conceptions, could impress upon paper all that is living so full and warm within me, that it might be the.
                                                <div className="mt-2">
                                                    <a href="#!" className="btn btn-sm btn-subtle-primary">Read More <i className="ri-arrow-right-line ms-1 align-middle"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                </Tab.Content>
                            </Card.Body>
                        </Tab.Container>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default VerticalCardTab;