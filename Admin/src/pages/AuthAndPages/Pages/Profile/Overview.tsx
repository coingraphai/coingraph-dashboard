import React from 'react'
import { Card, Col, Image, Row, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'

// image
import img1 from 'assets/images/brands/shopify.png'
import img2 from 'assets/images/brands/skype.png'
import img3 from 'assets/images/brands/evernote.png'

const Overview = () => {
    return (
        <React.Fragment>
            <Tab.Pane eventKey="overview-tab" className="fade show">
                <h6 className="card-title">Overview</h6>
                <p className="text-muted mb-2">A <b>Web Developer</b> creates and designs different websites for clients. They are responsible for their aesthetic as well as their function. Professionals in this field may also need to be able to ensure sites are compatible with multiple types of media. Web Developers need to have a firm understanding of programming and graphical design. Having a strong resume that emphasizes these attributes makes it significantly easier to get hired as a Web Developer.</p>
                <p className="text-muted">As a web designer, my objective is to make a positive impact on clients, co-workers, and the Internet using my skills and experience to design compelling and attractive websites. Solving code problems. Editing & Design with designing team in the company to build perfect web designs.</p>
                <h6 className="card-title mb-3">Latest Tasks</h6>
                <ul className="vstack gap-2 list-unstyled">
                    <li>
                        <div className="p-2 bg-light rounded-1 position-relative hstack gap-2">
                            <div className="flex-grow-1">
                                <input className="form-check-input me-2" type="checkbox" name="tasks" id="tasks1" defaultValue=''/>
                                <label className="form-check-label stretched-link" htmlFor="tasks1">
                                    Contact client for outstanding invoices (Monthly)
                                </label>
                            </div>
                            <p className="text-muted fs-sm mb-0">24 July, 2023</p>
                            <span className="badge bg-secondary">New</span>
                        </div>
                    </li>
                    <li>
                        <div className="p-2 bg-light rounded-1 position-relative hstack gap-2">
                            <div className="flex-grow-1">
                                <input className="form-check-input me-2" type="checkbox" name="tasks" id="tasks2" defaultValue=''/>
                                <label className="form-check-label stretched-link" htmlFor="tasks2">
                                    Respond to offer question
                                </label>
                            </div>
                            <p className="text-muted fs-sm mb-0">16 Jun, 2023</p>
                            <span className="badge bg-warning">Pending</span>
                        </div>
                    </li>
                    <li>
                        <div className="p-2 bg-light rounded-1 position-relative hstack gap-2">
                            <div className="flex-grow-1">
                                <input className="form-check-input me-2" type="checkbox" name="tasks" id="tasks3" defaultValue=''/>
                                <label className="form-check-label stretched-link" htmlFor="tasks3">
                                    Update the contact page style
                                </label>
                            </div>
                            <p className="text-muted fs-sm mb-0">23 May, 2023</p>
                            <span className="badge bg-info">Open</span>
                        </div>
                    </li>
                    <li>
                        <div className="p-2 bg-light rounded-1 position-relative hstack gap-2">
                            <div className="flex-grow-1">
                                <input className="form-check-input me-2" type="checkbox" name="tasks" id="tasks4" defaultValue=''/>
                                <label className="form-check-label stretched-link" htmlFor="tasks4">
                                    Call the design agency to finalize mockups
                                </label>
                            </div>
                            <p className="text-muted fs-sm mb-0">09 Feb, 2023</p>
                            <span className="badge bg-danger">Close</span>
                        </div>
                    </li>
                </ul>

                <div>
                    <h6 className="card-title mb-3">Experience</h6>

                    <Row>
                        <Col lg={4}>
                            <Card className="border">
                                <Card.Body>
                                    <div className="d-flex gap-2">
                                        <div className="avatar-sm flex-shrink-0">
                                            <div className="avatar-title bg-success-subtle rounded-1">
                                                <Image src={img1} alt="shopify" className="avatar-xs" />
                                            </div>
                                        </div>
                                        <div className="flex-grow-1">
                                            <Link to="/#">
                                                <h6 className="fs-md">Lead Product Designer</h6>
                                            </Link>
                                            <p className="text-muted mb-0"><Link to="/#">Themesbrand</Link>, Preset</p>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col lg={4}>
                            <Card className="border">
                                <Card.Body>
                                    <div className="d-flex gap-2">
                                        <div className="avatar-sm flex-shrink-0">
                                            <div className="avatar-title bg-info-subtle rounded-1">
                                                <Image src={img2} alt="skype" className="avatar-xs" />
                                            </div>
                                        </div>
                                        <div className="flex-grow-1">
                                            <Link to="/#">
                                                <h6 className="fs-md">Product Designer</h6>
                                            </Link>
                                            <p className="text-muted mb-0"><Link to="/#">Web Infract</Link>, 2018 - 2021</p>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col lg={4}>
                            <Card className="border">
                                <Card.Body>
                                    <div className="d-flex gap-2">
                                        <div className="avatar-sm flex-shrink-0">
                                            <div className="avatar-title bg-success-subtle rounded-1">
                                                <Image src={img3} alt="Evernote" className="avatar-xs" />
                                            </div>
                                        </div>
                                        <div className="flex-grow-1">
                                            <Link to="/#">
                                                <h6 className="fs-md">Visual Designer</h6>
                                            </Link>
                                            <p className="text-muted mb-0"><Link to="/#">Judia Infosys</Link>, 2015 - 2018</p>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </div>

                <div>
                    <h6 className="card-title mb-3">Skills</h6>
                    <div className="hstack gap-2 flex-wrap">
                        <span className="badge border border-dark-subtle text-body">Product Design</span>
                        <span className="badge border border-dark-subtle text-body">Design</span>
                        <span className="badge border border-dark-subtle text-body">Team Leaders</span>
                        <span className="badge border border-dark-subtle text-body">Webflow</span>
                    </div>
                </div>
            </Tab.Pane>
        </React.Fragment>
    )
}

export default Overview