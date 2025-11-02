import React from 'react'
import { Card, Col, Nav, Row, Tab } from 'react-bootstrap'

const ArrowNavtabs = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Arrow Nav tabs</h4>
                            <p className="text-muted mb-0">Use <code>arrow-navtabs </code>class to create arrow nav tabs.</p>
                        </Card.Header>
                        <Card.Body>
                            <Tab.Container defaultActiveKey="arrow-overview">
                                <Nav as="ul" variant="pills" className="arrow-navtabs nav-success bg-light mb-3">
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="arrow-overview">
                                            <span className="d-block d-sm-none"><i className="mdi mdi-home-variant"></i></span>
                                            <span className="d-none d-sm-block">Overview</span>
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="arrow-profile">
                                            <span className="d-block d-sm-none"><i className="mdi mdi-account"></i></span>
                                            <span className="d-none d-sm-block">Profile</span>
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="arrow-contact">
                                            <span className="d-block d-sm-none"><i className="mdi mdi-email"></i></span>
                                            <span className="d-none d-sm-block">Contact</span>
                                        </Nav.Link>
                                    </Nav.Item>
                                </Nav>
                                <Tab.Content className="text-muted">
                                    <Tab.Pane eventKey="arrow-overview">
                                        <h6>Give your text a good structure</h6>
                                        <p className="mb-0">
                                            Contrary to popular belief, you don’t have to work endless nights and hours to create a <a href="#!" className="text-decoration-underline"><b>Fantastic Design</b></a> by using complicated 3D elements. Flat design is your friend. Remember that. And the great thing about flat design is that it has become more and more popular over the years, which is excellent news to the beginner and advanced designer.
                                        </p>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="arrow-profile">
                                        <h6>Use a color palette</h6>
                                        <p className="mb-0">
                                            Opposites attract, and that’s a fact. It’s in our nature to be interested in the unusual, and that’s why using contrasting colors in <a href="#!" className="text-decoration-underline"><b>Graphic Design</b></a> is a must. It’s eye-catching, it makes a statement, it’s impressive graphic design. Increase or decrease the letter spacing depending on the situation and try, try again until it looks right, and each letter has the perfect spot of its own.
                                        </p>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="arrow-contact">
                                        <h6>Contact</h6>
                                        <p className="mb-0">
                                            Consistency is the one thing that can take all of the different elements in your design, and tie them all together and make them work. In an awareness campaign, it is vital for people to begin put 2 and 2 together and begin to recognize your cause. Consistency piques people’s interest is that it has become more and more popular over the years, which is excellent news to the beginner and advanced <a href="#!" className="text-decoration-underline"><b>Contact Designer</b></a>.
                                        </p>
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

export default ArrowNavtabs;