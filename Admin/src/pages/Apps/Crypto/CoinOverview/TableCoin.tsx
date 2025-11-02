import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Cointabledata from './Cointabledata'

const TableCoin = () => {
    return (
        <React.Fragment>
            <Row>
                <Col lg={6}>
                    <Card>
                        <Card.Header className='hstack gap-2 align-items-center'>
                            <h5 className="card-title flex-grow-1 mb-0">Sell Order</h5>
                            <Link to="#!">View All <i className="bi bi-arrow-right align-baseline"></i></Link>
                        </Card.Header>
                        <Card.Body className='pt-2'>
                            <Cointabledata />
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={6}>
                    <Card>
                        <Card.Header className='hstack gap-2 align-items-center'>
                            <h5 className="card-title flex-grow-1 mb-0">Buy Order</h5>
                            <Link to="#!">View All <i className="bi bi-arrow-right align-baseline"></i></Link>
                        </Card.Header>
                        <Card.Body className='pt-2'>
                            <Cointabledata />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default TableCoin