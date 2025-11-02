import { ActiveData, GainersData } from 'Common/data/cryptoData'
import React from 'react'
import { Card, Col, Nav, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { ActiveChart, GainersChart } from './Charts'
interface activeDataType {
    id: number,
    title: string,
    name: string,
    price: number,
    number: number,
    persent: number,
    color: string,
    activeli?: string,
}
interface GainersDataType {
    id: number,
    title: string,
    name: string,
    price: number,
    number: number,
    persent: number,
    color: string,
    active?: string
}

const StockMarket = () => {
    return (
        <React.Fragment>

            <Col xl={4}>
                <Card className="card-height-100">
                    <Tab.Container defaultActiveKey='stockMarketActive'>
                        <Card.Header className="align-items-center d-flex">
                            <h6 className="card-title mb-0 flex-grow-1">Stock Market</h6>
                            <div className="flex-shrink-0">

                                <Nav className="nav nav-pills gap-1" role="tablist" aria-orientation="vertical">
                                    <Nav.Item>
                                        <Nav.Link as="button" eventKey="stockMarketActive" bsPrefix="btn btn-ghost-success btn-sm">
                                            Active
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item>
                                        <Nav.Link as="button" eventKey="stockMarketGainers" bsPrefix="btn btn-ghost-secondary btn-sm" >
                                            Gainers
                                        </Nav.Link>
                                    </Nav.Item>
                                </Nav>
                            </div>
                        </Card.Header>
                        <Card.Body>
                            <Tab.Content id="popularPropertyContent">
                                <Tab.Pane eventKey="stockMarketActive">
                                    <ActiveChart dataColors='["--tb-primary"]' />
                                    <ul className="list-group list-group-none mb-0 mt-2">
                                        {(ActiveData || []).map((item: activeDataType, key: number) => (
                                            <li className={`list-group-item list-group-item-action ${item.activeli}`} key={key}>
                                                <div className="d-flex">
                                                    <div className="flex-grow-1">
                                                        <Link to="/apps-crypto-coin-overview"><h6 className="mb-1">{item.title}</h6></Link>
                                                        <p className="text-muted mb-0">{item.name}</p>
                                                    </div>
                                                    <div className="flex-shrink-0 text-end">
                                                        <h6 className="mb-1">${(item.price).toFixed(2)}</h6>
                                                        <p className="fs-xs mb-0"><span className={`text-${item.color} me-1`}>{item.number}</span> <span className={`text-${item.color}`}>{(item.persent).toFixed(2)}%</span></p>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </Tab.Pane>

                                <Tab.Pane eventKey="stockMarketGainers">
                                    <GainersChart dataColors='["--tb-secondary"]' />
                                    <ul className="list-group list-group-none mb-0 mt-2">
                                        {(GainersData || []).map((items: GainersDataType, key: number) => (
                                            <li className={`list-group-item list-group-item-action ${items.active}`} key={key}>
                                                <div className="d-flex">
                                                    <div className="flex-grow-1">
                                                        <Link to="/apps-crypto-coin-overview"><h6 className="mb-1">{items.title}</h6></Link>
                                                        <p className="text-muted mb-0">{items.name}</p>
                                                    </div>
                                                    <div className="flex-shrink-0 text-end">
                                                        <h6 className="mb-1">${(items.price).toFixed(2)}</h6>
                                                        <p className="fs-xs mb-0"><span className={`text-${items.color} me-1`}>{items.number}</span> <span className={`text-${items.color}`}>{(items.persent).toFixed(2)}%</span></p>
                                                    </div>
                                                </div>
                                            </li>

                                        ))}
                                    </ul>
                                </Tab.Pane>
                            </Tab.Content>
                        </Card.Body>
                    </Tab.Container>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default StockMarket