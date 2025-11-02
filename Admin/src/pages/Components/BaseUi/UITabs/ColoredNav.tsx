import React from 'react'
import { Card, Col, Nav, Row, Tab } from 'react-bootstrap'
import avatar1 from "assets/images/users/avatar-1.jpg"
import avatar2 from "assets/images/users/avatar-2.jpg"
import avatar3 from "assets/images/users/avatar-3.jpg"
import avatar4 from "assets/images/users/avatar-4.jpg"


const ColoredNav = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Colored Nav</h4>
                            <p className="text-muted mb-0">Use <code>nav-custom-</code> class with modifier class to color tabs.</p>
                        </Card.Header>
                        <Card.Body>
                            <Tab.Container defaultActiveKey="nav-colored-home">
                                <Nav as="ul" variant="pills" className="nav-custom nav-custom-success mb-3" role="tablist">
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="nav-colored-home">
                                            Home
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="nav-colored-profile">
                                            Profile
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="nav-colored-messages">
                                            Messages
                                        </Nav.Link>
                                    </Nav.Item>
                                </Nav>
                                <Tab.Content className="text-muted">
                                    <Tab.Pane eventKey="nav-colored-home">
                                        <div className="d-flex mb-3">
                                            <div className="flex-shrink-0">
                                                <img src={avatar2} alt="" className="avatar-md rounded" />
                                            </div>
                                            <div className="flex-grow-1 ms-3">
                                                Food truck fixie locavore, accusamus mcsweeney&apos;s marfa nulla
                                                single-origin coffee squid. Exercitation +1 labore velit, blog
                                                sartorial PBR leggings next level wes anderson artisan four loko
                                                farm-to-table craft beer twee. commodo enim craft beer mlkshk aliquip jean shorts ullamco.
                                            </div>
                                        </div>
                                        <div className="d-flex">
                                            <div className="flex-grow-1 me-3">
                                                For that very reason, I went on a quest and spoke to many different professional graphic designers and asked them what graphic design tips they live. vinyl cillum PBR. Homo nostrud organic, assumenda labore aesthetic magna delectus.
                                            </div>
                                            <div className="flex-shrink-0">
                                                <img src={avatar3} alt="" className="avatar-md rounded" />
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="nav-colored-profile">
                                        <div className="d-flex mb-3">
                                            <div className="flex-shrink-0">
                                                <img src={avatar4} alt="" className="avatar-md rounded" />
                                            </div>
                                            <div className="flex-grow-1 ms-3">
                                                Increase or decrease the letter spacing depending on the situation and try, try again until it looks right, and each. next level wes anderson artisan four loko farm-to-table craft beer twee. commodo enim craft beer mlkshk aliquip jean shorts ullamco.
                                            </div>
                                        </div>
                                        <div className="d-flex">
                                            <div className="flex-grow-1 me-3">
                                                Experiment and play around with the fonts that you already have in the software you’re working with reputable font websites. commodo enim craft beer mlkshk aliquip jean shorts ullamco ad vinyl cillum PBR. Homo nostrud organic.
                                            </div>
                                            <div className="flex-shrink-0">
                                                <img src={avatar1} alt="" className="avatar-md rounded" />
                                            </div>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="nav-colored-messages">
                                        <div className="d-flex mb-3">
                                            <div className="flex-shrink-0">
                                                <img src={avatar4} alt="" className="avatar-md rounded" />
                                            </div>
                                            <div className="flex-grow-1 ms-3">
                                                Trust fund seitan letterpress, keytar raw denim keffiyeh etsy art party before they sold out master cleanse gluten-free squid scenester freegan cosby sweater. Fanny pack portland seitan DIY, art party locavore wolf cliche high life echo park Austin.
                                            </div>
                                        </div>
                                        <div className="d-flex">
                                            <div className="flex-grow-1 me-3">
                                                Increase or decrease the letter spacing depending on the situation and try, try again until it looks right, and each assumenda labore aes Homo nostrud organic, assumenda labore aesthetic magna elements, buttons, everything..
                                            </div>
                                            <div className="flex-shrink-0">
                                                <img src={avatar1} alt="" className="avatar-md rounded" />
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

export default ColoredNav