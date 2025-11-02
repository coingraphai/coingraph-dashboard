import { tilebox3 } from 'Common/data'
import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import CountUp from 'react-countup'

const Tilebox3 = () => {
    return (
        <React.Fragment>
            <Row>
                {
                    (tilebox3 || []).map((item: any, idx: any) => (
                        <Col xl={3} sm={6} key={idx}>
                            <Card>
                                <Card.Body>
                                    <div className="avatar-sm float-end">
                                        <div className={`avatar-title bg-${item.iconcolor}-subtle text-${item.iconcolor} rounded fs-3xl`}>
                                            <i className={item.icon}></i>
                                        </div>
                                    </div>
                                    <p className="fs-md text-muted mb-4">{item.title}</p>
                                    <h4 className="mb-3"><span className="counter-value" data-target="154.79">
                                        <CountUp className="counter-value" decimal='.' decimals={2} start={0} end={item.value}></CountUp>
                                    </span>{item.unit} </h4>
                                    <p className={`text-${item.color} mb-0`}><i className={`bi bi-arrow-${item.arrow} me-1`}></i> {item.change}</p>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                }
            </Row>
        </React.Fragment>
    )
}

export default Tilebox3