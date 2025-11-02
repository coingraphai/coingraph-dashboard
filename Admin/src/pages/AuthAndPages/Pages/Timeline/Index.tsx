import BreadCrumb from 'Common/BreadCrumb'
import { HorizontalTimeline, TimelineEffect } from 'Common/data/timeline'
import React from 'react'
import { Card, Col, Container, Image, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

// image
import avatar9 from 'assets/images/users/avatar-9.jpg'
import avatar8 from 'assets/images/users/avatar-8.jpg'
import avatar3 from 'assets/images/users/avatar-3.jpg'
import avatar4 from 'assets/images/users/avatar-4.jpg'
import avatar2 from 'assets/images/users/avatar-2.jpg'
import avatar5 from 'assets/images/users/avatar-5.jpg'
import img3 from 'assets/images/small/img-3.jpg'
import img5 from 'assets/images/small/img-5.jpg'
import img7 from 'assets/images/small/img-7.jpg'
import img9 from 'assets/images/small/img-9.jpg'

const Timeline = () => {
    document.title = "Timeline | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} title='Timeline' pageTitle='Pages' isCustomizer={true} />
                <Row>
                    {(TimelineEffect || []).map((item: any, key: number) => (
                        <Col lg={4} md={6} key={item.id}>
                            <Card>
                                <Card.Header>
                                    <h6 className="card-title mb-0">{item.title}</h6>
                                </Card.Header>
                                <Card.Body>
                                    <ul className={`activity-timeline-2 effect-${item.pattern} list-unstyled mb-0`}>
                                        <li>
                                            <h6 className="fs-sm">Purchase by James Price</h6>
                                        </li>
                                        <li>
                                            <h6 className="fs-sm">New ticket received <span className="badge text-bg-info align-middle ms-1">New</span></h6>
                                        </li>
                                        <li>
                                            <h6 className="fs-sm">Adding a new event with attachments</h6>
                                        </li>
                                        <li>
                                            <h6 className="fs-sm">Templates layout upload</h6>
                                        </li>
                                    </ul>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}

                    {/* Vertical Timeline */}

                    <Col lg={6}>
                        <Card>
                            <Card.Header>
                                <h6 className="card-title mb-0">Vertical Timeline</h6>
                            </Card.Header>
                            <Card.Body>
                                <div className="activity-timeline activity-main">
                                    <div className="activity-item d-flex">
                                        <div className="flex-shrink-0">
                                            <Image src={avatar9} alt="" className="avatar-xs rounded-circle activity-avatar" />
                                        </div>
                                        <div className="flex-grow-1 ms-3">
                                            <h6 className="mb-1 lh-base">Purchased by James Price</h6>
                                            <p className="text-muted mb-2">Product noise evolve smartwatch </p>
                                            <small className="mb-0 text-muted">05:57 AM Today</small>
                                        </div>
                                    </div>
                                    <div className="activity-item py-3 d-flex">
                                        <div className="flex-shrink-0">
                                            <Image src={avatar8} alt="" className="avatar-xs rounded-circle activity-avatar" />
                                        </div>
                                        <div className="flex-grow-1 ms-3">
                                            <h6 className="mb-1 lh-base">Natasha Carey have liked the products</h6>
                                            <p className="text-muted mb-2">Allow users to like products in your WooCommerce store.</p>
                                            <small className="mb-0 text-muted">25 Dec, 2022</small>
                                        </div>
                                    </div>
                                    <div className="activity-item py-3 d-flex">
                                        <div className="flex-shrink-0">
                                            <Image src={avatar3} alt="" className="avatar-xs rounded-circle activity-avatar" />
                                        </div>
                                        <div className="flex-grow-1 ms-3">
                                            <h6 className="mb-1 lh-base">Today offers by <Link to="/#" className="link-secondary">Digitech Galaxy</Link></h6>
                                            <p className="text-muted mb-2">Offer is valid on orders of $230 Or above for selected products only.</p>
                                            <small className="mb-0 text-muted">12 Dec, 2022</small>
                                        </div>
                                    </div>
                                    <div className="activity-item py-3 d-flex">
                                        <div className="flex-shrink-0">
                                            <Image src={avatar4} alt="" className="avatar-xs rounded-circle activity-avatar" />
                                        </div>
                                        <div className="flex-grow-1 ms-3">
                                            <h6 className="mb-1 lh-base">Favorites Product</h6>
                                            <p className="text-muted mb-2">Esther James have favorites product.</p>
                                            <small className="mb-0 text-muted">25 Nov, 2022</small>
                                        </div>
                                    </div>
                                    <div className="activity-item py-3 d-flex">
                                        <div className="flex-shrink-0">
                                            <Image src={avatar2} alt="" className="avatar-xs rounded-circle activity-avatar" />
                                        </div>
                                        <div className="flex-grow-1 ms-3">
                                            <h6 className="mb-1 lh-base">Flash sale starting <span className="text-primary">Tomorrow.</span></h6>
                                            <p className="text-muted mb-2">Flash sale by <Link to="/#" className="link-secondary fw-medium">Zoetic Fashion</Link></p>
                                            <small className="mb-0 text-muted">22 Oct, 2022</small>
                                        </div>
                                    </div>
                                    <div className="activity-item d-flex">
                                        <div className="flex-shrink-0">
                                            <Image src={avatar5} alt="" className="avatar-xs rounded-circle activity-avatar" />
                                        </div>
                                        <div className="flex-grow-1 ms-3">
                                            <h6 className="mb-1 lh-base">Monthly sales report</h6>
                                            <p className="text-muted mb-2"><span className="text-danger">2 days left</span> notification to submit the monthly sales report. <Link to="#" className="link-warning text-decoration-underline">Reports Builder</Link></p>
                                            <small className="mb-0 text-muted">15 Oct, 2022</small>
                                        </div>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* Vertical Timeline 2 */}

                    <Col lg={6}>
                        <Card>
                            <Card.Header>
                                <h6 className="card-title mb-0">Vertical Timeline 2</h6>
                            </Card.Header>
                            <Card.Body>
                                <ul className="activity-timeline-2 list-unstyled mb-0">
                                    <li>
                                        <h6 className="fs-sm">Purchase by James Price</h6>
                                        <p>09:24 PM</p>
                                        <p className="mb-0">Product noise evolve smartwatch</p>
                                    </li>
                                    <li>
                                        <h6 className="fs-sm">New ticket received <span className="badge text-bg-info align-middle ms-1">New</span></h6>
                                        <p className="mb-3">4 days ago</p>
                                        <p className="text-muted mb-0">User <span className="text-secondary">Erica245</span> submitted a ticket</p>
                                    </li>
                                    <li>
                                        <h6 className="fs-sm">Adding a new event with attachments</h6>
                                        <p className="mb-3">30 days ago</p>
                                        <div className="d-inline-flex gap-2">
                                            <div className="row g-3">
                                                <div className="col-auto">
                                                    <div className="d-flex position-relative gap-2 border border-dashed p-2 rounded">
                                                        <div className="flex-shrink-0">
                                                            <i className="bi bi-file-earmark-image fs-xl text-danger"></i>
                                                        </div>
                                                        <div className="flex-grow-1 ms-2">
                                                            <Link to="/#" className="stretched-link">
                                                                <h6>UI/UX design</h6>
                                                            </Link>
                                                            <small>685 KB</small>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-auto">
                                                    <div className="d-flex position-relative gap-2 border border-dashed p-2 rounded ">
                                                        <div className="flex-shrink-0">
                                                            <i className="bi bi-file-pdf fs-xl text-info"></i>
                                                        </div>
                                                        <div className="flex-grow-1 ms-2">
                                                            <Link to="/#" className="stretched-link">
                                                                <h6>Judia Invoice</h6>
                                                            </Link>
                                                            <small>342 KB</small>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <h6 className="fs-sm">Templates layout upload</h6>
                                        <p className="mb-3">1 week ago</p>
                                        <p className="text-muted fst-italic">
                                            Powerful, clean & modern responsive bootstrap 5 admin template. The maximum file size for uploads in this demo :
                                        </p>
                                        <div className="d-flex flex-wrap border border-dashed gap-2 p-2 rounded">
                                            <Image src={img3} alt="" className="avatar-md rounded object-fit-cover" />
                                            <Image src={img5} alt="" className="avatar-md rounded object-fit-cover" />
                                            <Image src={img7} alt="" className="avatar-md rounded object-fit-cover" />
                                            <Image src={img9} alt="" className="avatar-md rounded object-fit-cover" />
                                        </div>
                                    </li>
                                </ul>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <h6 className="card-title mb-3">Horizontal Timeline</h6>
                    <Card>
                        <Card.Body className="p-0">
                            <Row className="g-0">
                                {(HorizontalTimeline || []).map ((item:any, key:number) => (
                                <Col lg={3} md={6} key={item.id}>
                                    <Card className="rounded-0 shadow-none h-100 border-end-md border-bottom border-bottom-md-0 mb-0 text-center">
                                        <Card.Body>
                                            <div className="avatar-sm mx-auto mb-3">
                                                <div className={`avatar-title bg-${item.color}-subtle text-${item.color} fs-xl rounded-1`}>
                                                    <i className={`ph-${item.icon}`}></i>
                                                </div>
                                            </div>
                                            <div>
                                                <h5 className="fs-md mb-1">{item.title}</h5>
                                                <p className="text-muted mb-2">{item.date}</p>
                                                <p className="mb-0 text-muted text-truncate-two-lines">{item.pera}</p>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                ))}
                            </Row>
                        </Card.Body>
                    </Card>
            </Container>
        </React.Fragment>
    )
}

export default Timeline