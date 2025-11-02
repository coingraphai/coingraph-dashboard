import { coinmarket, liveTradingData, livetwo } from 'Common/data'
import React from 'react'
import { Card, Col, Row, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'

interface coinmarketType {
    id: number;
    name: string;
    logo: string;
    description: string;
    price: string | number;
    change: any;
    changePercentage: number;
}

const CoinandLive = () => {
    return (
        <React.Fragment>
            <Row>
                {/* Coin Market */}
                <Col lg={4}>
                    <Card className="overflow-hidden card-height-100" >
                        <Card.Header>
                            <h5 className="card-title mb-0">Coin Market</h5>
                        </Card.Header>
                        <Card.Body className="p-0 pt-2">
                            {(coinmarket || []).map((coin: coinmarketType, idx: number) => (
                                <ul className="list-group list-group-flush mb-0" key={idx}>
                                    <li className="list-group-item border-bottom">
                                        <div className="d-flex gap-2">
                                            <img src={coin.logo} alt="" className="avatar-xs" />
                                            <div className="flex-grow-1">
                                                <Link to="/apps-crypto-coin-overview">
                                                    <h5 className="fs-md mb-1">{coin.name}</h5>
                                                </Link>
                                                <p className="text-muted mb-0">{coin.description}</p>
                                            </div>
                                            <div className="flex-shrink-0 text-end">
                                                <h5 className="fs-md mb-1">{coin.price}</h5>
                                                <p className="mb-0">
                                                    <span className={coin.change < 0 ? 'text-danger' : 'text-success'}>
                                                        {coin.change}
                                                    </span>
                                                    <span className={coin.change < 0 ? 'text-danger ms-1' : 'text-success ms-1'}>
                                                        {coin.changePercentage}%
                                                    </span>
                                                </p>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            ))}
                        </Card.Body>
                    </Card>
                </Col>

                {/* Live Trading */}

                <Col lg={8}>
                    <Card className="overflow-hidden">
                        <Card.Header>
                            <Card.Title as="h5" className="mb-0">Live Trading</Card.Title>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-3">
                                <Col lg={6}>
                                    <Table className="table-sm mb-0">
                                        <thead className="thead-light">
                                            <tr>
                                                <th>Price(USD)</th>
                                                <th>Amount(BTC)</th>
                                                <th>Total(USD)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {liveTradingData.map((trade: any, idx: any) => (
                                                <tr key={idx}>
                                                    <td className={trade.isPositive ? 'text-success' : 'text-danger'}>
                                                        {trade.price.toFixed(2)}
                                                    </td>
                                                    <td className="text-muted">{trade.amount.toFixed(7)}</td>
                                                    <td className="text-muted">{trade.total.toFixed(2)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                </Col>
                                <Col lg={6}>
                                    <Table className="table-sm mb-0">
                                        <thead className="thead-light">
                                            <tr>
                                                <th>Price(USD)</th>
                                                <th>Amount(BTC)</th>
                                                <th>Total(USD)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {livetwo.map((trade: any, index: any) => (
                                                <tr key={index}>
                                                    <td className={trade.isPositive ? 'text-success' : 'text-danger'}>
                                                        {trade.price.toFixed(2)}
                                                    </td>
                                                    <td className="text-muted">{trade.amount.toFixed(7)}</td>
                                                    <td className="text-muted">{trade.total.toFixed(2)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>
        </React.Fragment>
    )
}

export default CoinandLive