import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { CardData } from '../../../../Common/data/index';

interface cardData {
    img: string,
    title: string,
    subtle: string,
    price: string,
    expense: string
}
const UsingGridCard = () => {
    return (
        <React.Fragment>
            <Row>
                <Col xs={12}>
                    <div className="justify-content-between d-flex align-items-center mt-3 mb-4">
                        <h5 className="mb-0 pb-1 text-decoration-underline">Using Grid Markup</h5>
                    </div>
                    <Row className="row-cols-xxl-5 row-cols-lg-3 row-cols-1">

                        {(CardData || []).map((item: cardData, key: number) => (
                            <Col key={key}>
                                <Card className="card-body">
                                    <div className="d-flex mb-4 align-items-center">
                                        <div className="flex-shrink-0">
                                            <img src={item.img} alt="" className="avatar-sm rounded-circle" />
                                        </div>
                                        <div className="flex-grow-1 ms-2">
                                            <h5 className="card-title mb-1">{item.title}</h5>
                                            <p className="text-muted mb-0">{item.subtle}</p>
                                        </div>
                                    </div>
                                    <h6 className="mb-1">{item.price}</h6>
                                    <p className="card-text text-muted">{item.expense}</p>
                                    <Link to="#" className="btn btn-primary btn-sm">See Details</Link>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default UsingGridCard