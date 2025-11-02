import { newlist } from 'Common/data/marketplaceData'
import React from 'react'
import { Button, Card, Col, Dropdown, Row, Tab } from 'react-bootstrap';

interface newlistType {
    image: string;
    title: string;
    status: string;
    stars: number;
    currentAmount: string;
    totalAmount: string | null;
    completionPercentage: string | null;
    color: string;
}

const Newlisting = () => {

    return (
        <React.Fragment>
            <Tab.Pane id="newListing" eventKey="newListing" aria-labelledby="newListing-tab" tabIndex={0}>
                <Card>
                    <Card.Body>
                        <div className="d-flex align-items-center">
                            <h4 className="card-title flex-grow-1 mb-0">IPO Listing</h4>
                            <div className="search-box flex-shrink-0">
                                <input type="text" className="form-control" placeholder="Search for IPO coin, price etc..." defaultValue='' />
                                <i className="ri-search-2-line search-icon"></i>
                            </div>
                        </div>
                    </Card.Body>
                </Card>

                {/* widget */}

                <Row>
                    {(newlist || []).map((card: newlistType, index: number) => (
                        <Col lg={3} key={index}>
                            <Card>
                                <Card.Body>
                                    <div className="d-flex align-items-center gap-2 mb-4">
                                        <img src={card.image} alt="" className="avatar-sm flex-shrink-0" />
                                        <div className="flex-grow-1">
                                            <h6 className="fw-medium mb-1">{card.title}</h6>
                                            <p className={`text-${card.color} mb-0`}>{card.status}</p>
                                        </div>
                                        <Dropdown className="flex-shrink-0">
                                            <Dropdown.Toggle as="a" className="arrow-none text-reset dropdown-btn" href="#">
                                                <i className="bi bi-three-dots-vertical"></i>
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#">Current Years</Dropdown.Item>
                                                <Dropdown.Item href="#">Last Years</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                    <div className="text-warning hstack gap-1 fs-lg mb-3">
                                        {Array.from({ length: 5 }).map((_, starIndex) => (
                                            <i key={starIndex} className={`bi bi-star${card.stars >= starIndex + 1 ? "-fill" : card.stars > starIndex ? "-half" : ""}`}></i>
                                        ))}
                                    </div>
                                    <div className="d-flex justify-content-between gap-2">
                                        <h6 className="text-muted fs-lg mb-0">
                                            <span className="text-body">{card.currentAmount}</span>
                                            {card.totalAmount && <>/ {card.totalAmount}</>}
                                        </h6>
                                        {card.completionPercentage && <span className="text-success">{card.completionPercentage}</span>}
                                    </div>
                                    <div className="mt-4">
                                        <Button variant="outline-primary" className="btn-hover w-100">
                                            Buy Now
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

            </Tab.Pane>
        </React.Fragment >
    )
}

export default Newlisting
