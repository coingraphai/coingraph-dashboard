import { tilebox2 } from 'Common/data'
import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import CountUp from 'react-countup'

const Tilebox2 = () => {
    return (
        <React.Fragment>
            <Row>
                {
                    (tilebox2 || []).map((item: any, idx: any) => (
                        <Col xxl sm={6} key={idx}>
                            <Card className="overflow-hidden">
                                <Card.Body>
                                    <span className={`badge bg-${item.color}-subtle text-${item.color} float-end`}><i className={`bi bi-arrow-${item.icon}`}></i> {item.percent}%</span>
                                    <h5 className="fs-lg mb-1">{item.name}</h5>
                                    <p className="text-muted fs-xs mb-4">{item.symbol}</p>
                                    <h4 className="mb-0">$<span className="counter-value" data-target={item.price}>
                                        <CountUp className="counter-value" decimal='.' decimals={2} start={0} end={item.price}></CountUp>
                                    </span> <small className="fw-normal text-muted fs-xs">USD</small>
                                    </h4>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                }
            </Row>
        </React.Fragment>
    )
}

export default Tilebox2