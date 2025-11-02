import React from 'react'
import { Card, Col, Nav, Row, Tab } from 'react-bootstrap'
import img3 from 'assets/images/small/img-3.jpg'
import img4 from 'assets/images/small/img-4.jpg'
import img5 from 'assets/images/small/img-5.jpg'
import img6 from 'assets/images/small/img-6.jpg'
import img7 from 'assets/images/small/img-7.jpg'
import img8 from 'assets/images/small/img-8.jpg'

const CustomVerticalTabs = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Custom Vertical Tabs</h4>
                            <p className="text-muted mb-0">Use <code>custom-verti-nav-pills</code> class to create custom vertical tabs.</p>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                <Tab.Container defaultActiveKey="custom-v-pills-home">
                                    <Col lg={3}>
                                        <Nav variant='pills' className="flex-column nav-pills-tab custom-verti-nav-pills text-center" role="tablist" aria-orientation="vertical">
                                            <Nav.Link eventKey="custom-v-pills-home">
                                                <i className="ri-home-4-line d-block fs-3xl mb-1"></i> Home
                                            </Nav.Link>
                                            <Nav.Link eventKey="custom-v-pills-profile">
                                                <i className="ri-user-2-line d-block fs-3xl mb-1"></i> Profile
                                            </Nav.Link>
                                            <Nav.Link eventKey="custom-v-pills-messages">
                                                <i className="ri-mail-line d-block fs-3xl mb-1"></i> Messages
                                            </Nav.Link>
                                        </Nav>
                                    </Col>
                                    <Col lg={9}>
                                        <Tab.Content className="text-muted mt-3 mt-lg-0">
                                            <Tab.Pane eventKey="custom-v-pills-home">
                                                <div className="d-flex mb-4">
                                                    <div className="flex-shrink-0">
                                                        <img src={img4} alt="" width="150" className="rounded" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <p className="mb-0">Experiment and play around with the fonts that you already have in the software you’re working with reputable font websites. commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus.</p>
                                                    </div>
                                                </div>
                                                <div className="d-flex">
                                                    <div className="flex-grow-1 me-3">
                                                        <p className="mb-0">Always want to make sure that your fonts work well together and try to limit the number of fonts you use to three or less. Experiment and play around with the fonts that you already have in the software you’re working with reputable font websites.</p>
                                                    </div>
                                                    <div className="flex-shrink-0">
                                                        <img src={img5} alt="" width="150" className="rounded" />
                                                    </div>
                                                </div>
                                            </Tab.Pane>

                                            <Tab.Pane eventKey="custom-v-pills-profile">
                                                <div className="d-flex mb-4">
                                                    <div className="flex-shrink-0">
                                                        <img src={img3} alt="" width="150" className="rounded" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <p className="mb-0">In some designs, you might adjust your tracking to create a certain artistic effect. It can also help you fix fonts that are poorly spaced to begin with. A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart.</p>
                                                    </div>
                                                </div>
                                                <div className="d-flex">
                                                    <div className="flex-grow-1 me-3">
                                                        <p className="mb-0">Each design is a new, unique piece of art birthed into this world, and while you have the opportunity to be creative and make your own style choices. For that very reason, I went on a quest and spoke to many different professional graphic designers.</p>
                                                    </div>
                                                    <div className="flex-shrink-0">
                                                        <img src={img6} alt="" width="150" className="rounded" />
                                                    </div>
                                                </div>
                                            </Tab.Pane>

                                            <Tab.Pane eventKey="custom-v-pills-messages">
                                                <div className="d-flex mb-4">
                                                    <div className="flex-shrink-0">
                                                        <img src={img7} alt="" width="150" className="rounded" />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <p className="mb-0">Trust fund seitan letterpress, keytar raw denim keffiyeh etsy art party before they sold out master cleanse gluten-free squid scenester freegan cosby sweater. Fanny pack portland seitan DIY, art party locavore wolf cliche high life echo park Austin. Cred vinyl keffiyeh DIY salvia PBR.</p>
                                                    </div>
                                                </div>
                                                <div className="d-flex">
                                                    <div className="flex-grow-1 me-3">
                                                        <p className="mb-0">They all have something to say beyond the words on the page. They can come across as casual or neutral, exotic or graphic. That&apos;s why it&apos;s important to think about your message, then choose a font that fits. Cosby sweater eu banh mi, qui irure terry richardson ex squid.</p>
                                                    </div>
                                                    <div className="flex-shrink-0">
                                                        <img src={img8} alt="" width="150" className="rounded" />
                                                    </div>
                                                </div>
                                            </Tab.Pane>

                                        </Tab.Content>
                                    </Col>
                                </Tab.Container>
                            </Row>
                        </Card.Body>
                    </Card>

                </Col>


            </Row>
        </React.Fragment>
    )
}

export default CustomVerticalTabs;