import React from 'react'
import { Card, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import SimpleBar from 'simplebar-react'

const RecentActivity = () => {
    return (
        <React.Fragment>
            <Col xl={4} lg={6}>
                <Card className="card-height-100">
                    <Card.Header className=" d-flex align-items-center">
                        <h5 className="card-title flex-grow-1 mb-0">Recent Activity</h5>
                        <div className="flex-shrink-0">
                            <Link to="#" className="btn btn-subtle-info btn-sm">View More <i className="ph-caret-right align-middle"></i></Link>
                        </div>
                    </Card.Header>
                    <Card.Body className=" px-0">
                        <SimpleBar className="px-3" style={{ maxHeight: "352px" }}>
                            <ul className="activity-timeline-2 list-unstyled mb-0 pt-1">
                                <li>
                                    <h6 className="mb-1 lh-base">Monthly sales report</h6>
                                    <p className="text-muted mb-2"><span className="text-danger">2 days left</span> notification to submit the monthly sales report. <Link to="#" className="link-warning text-decoration-underline">Reports Builder</Link></p>
                                    <small className="mb-0 text-muted">15 Oct, 2023</small>
                                </li>
                                <li>
                                    <h6 className="mb-1 lh-base">Favorites Product</h6>
                                    <p className="text-muted mb-2">Esther James have Favorites product.</p>
                                    <small className="mb-0 text-muted">25 Nov, 2023</small>
                                </li>
                                <li>
                                    <h6 className="fs-md">Purchase by James Price</h6>
                                    <p>09:24 PM</p>
                                    <p className="mb-0">Product noise evolve smartwatch</p>
                                </li>
                                <li>
                                    <h6 className="fs-md">New ticket received <span className="badge text-bg-info align-middle ms-1">New</span></h6>
                                    <p className="mb-3">4 days ago</p>
                                    <p className="text-muted mb-0">User <span className="text-secondary">Erica245</span> submitted a ticket</p>
                                </li>
                                <li>
                                    <h6 className="mb-1 lh-base">Natasha Carey have liked the products</h6>
                                    <p className="text-muted mb-2">Allow users to like products in your WooCommerce store.</p>
                                    <small className="mb-0 text-muted">25 Dec, 2023</small>
                                </li>
                                <li>
                                    <h6 className="fs-md">Adding a new event with attachments</h6>
                                    <p className="mb-3">30 days ago</p>
                                    <div className="d-inline-flex gap-2">
                                        <div className="row g-3">
                                            <div className="col-auto">
                                                <div className="d-flex position-relative gap-2 border border-dashed p-2 rounded">
                                                    <div className="flex-shrink-0">
                                                        <i className="bi bi-file-earmark-image fs-xl text-danger"></i>
                                                    </div>
                                                    <div className="flex-grow-1 ms-2">
                                                        <Link to="#" className="stretched-link">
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
                                                        <Link to="#" className="stretched-link">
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
                                    <h6 className="mb-1 lh-base">Flash sale starting <span className="text-primary">Tomorrow.</span></h6>
                                    <p className="text-muted mb-2">Flash sale by <Link to="#" className="link-secondary fw-medium">Zoetic Fashion</Link></p>
                                    <small className="mb-0 text-muted">22 Oct, 2023</small>
                                </li>
                                <li>
                                    <h6 className="mb-1 lh-base">Today offers by <Link to="#" className="link-secondary">Digitech Galaxy</Link></h6>
                                    <p className="text-muted mb-2">Offer is valid on orders of $230 Or above for selected products only.</p>
                                    <small className="mb-0 text-muted">12 Dec, 2023</small>
                                </li>
                            </ul>
                        </SimpleBar>
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default RecentActivity