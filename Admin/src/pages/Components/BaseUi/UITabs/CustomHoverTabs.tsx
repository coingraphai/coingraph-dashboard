import React from 'react'
import { Card, Col, Nav, Row, Tab } from 'react-bootstrap'

const CustomHoverTabs = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xxl={12}>
                    <Card>
                        <Tab.Container defaultActiveKey="custom-hover-customere">
                            <Card.Body>
                                <h4 className="card-title mb-1">Custom Hover Tabs</h4>
                                <p className="text-muted mb-0">Use <code>custom-hover-nav-tabs</code> class to create custom hover tabs.</p>
                            </Card.Body>
                            <div className="border">
                                <Nav as="ul" variant='pills' className="custom-hover-nav-tabs">
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="custom-hover-customere">
                                            <i className="ri-user-fill nav-icon nav-tab-position"></i>
                                            <h5 className="nav-titl nav-tab-position m-0">Customer</h5>
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="custom-hover-description">
                                            <i className="ri-file-text-line nav-icon nav-tab-position"></i>
                                            <h5 className="nav-titl nav-tab-position m-0">Description</h5>
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item as="li">
                                        <Nav.Link eventKey="custom-hover-reviews">
                                            <i className="ri-star-half-line nav-icon nav-tab-position"></i>
                                            <h5 className="nav-titl nav-tab-position m-0">Reviews</h5>
                                        </Nav.Link>
                                    </Nav.Item>
                                </Nav>
                            </div>
                            <Card.Body>
                                <Tab.Content className="text-muted">
                                    <Tab.Pane eventKey="custom-hover-customere">
                                        <h6>Customer Details</h6>
                                        <div className="table-responsive">
                                            <table className="table mb-0">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">#</th>
                                                        <th scope="col">Name</th>
                                                        <th scope="col">Address</th>
                                                        <th scope="col">Country</th>
                                                        <th scope="col">Zip Code</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <th scope="row">1</th>
                                                        <td>Ruby Butcher</td>
                                                        <td>412 Rosewood Lane</td>
                                                        <td>New York</td>
                                                        <td>10019</td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">2</th>
                                                        <td>Martha T Goldberg</td>
                                                        <td>2760 Clarksburg Park Road</td>
                                                        <td>Arizona</td>
                                                        <td>86038</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="custom-hover-description">
                                        <h6>Description</h6>
                                        <div className="table-responsive">
                                            <table className="table mb-0">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">Title</th>
                                                        <th scope="col">Categories</th>
                                                        <th scope="col">Author</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>Building Web Apps With Wordpress</td>
                                                        <td>Web, Wordpress, Design</td>
                                                        <td>Lucia Victor</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Information Technology</th>
                                                        <td>Management, Manager, Design</td>
                                                        <td>Arora Sumita</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="custom-hover-reviews">
                                        <h6>Customer Reviews</h6>
                                        <div className="table-responsive">
                                            <table className="table mb-0">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">Name</th>
                                                        <th scope="col">Location</th>
                                                        <th scope="col">Amount</th>
                                                        <th scope="col">Ratings</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>Luke Brown</td>
                                                        <td>New York</td>
                                                        <td>$745</td>
                                                        <td>4.4 <i className="ri-star-s-fill ms-1 text-warning align-middle"></i></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Matilda Walker</td>
                                                        <td>USA</td>
                                                        <td>$87.125</td>
                                                        <td>2.7 <i className="ri-star-s-fill ms-1 text-warning align-middle"></i></td>
                                                    </tr>
                                                </tbody>
                                            </table>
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

export default CustomHoverTabs;