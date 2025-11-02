import { Transaction1Data } from 'Common/data/cryptoData'
import React from 'react'
import { Card, Col, Image, Nav, Row, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Select from 'react-select';
interface selectorType {
    value: string,
    label: string
}

const RecentTransaction = () => {
    const options: selectorType[] = [
        { value: "ETH", label: "ETH" },
        { value: "BTC", label: "BTC" },
        { value: "LTC", label: "LTC" },
        { value: "SOL", label: "SOL" },
        { value: "USD", label: "USD" },
        { value: "DCR", label: "DCR" },
    ]

    const balanceOptions: selectorType[] = [
        { value: "ETH", label: "ETH" },
        { value: "BTC", label: "BTC" },
        { value: "SOL", label: "SOL" },
        { value: "LTC", label: "LTC" },
        { value: "USD", label: "USD" },
        { value: "DCR", label: "DCR" },
    ]

    return (
        <React.Fragment>
            <Col xxl={3}>
                <Row>
                    <Col xxl={12} lg={6}>
                        <Card className="card-height-100">
                            <Card.Body>
                                <Tab.Container defaultActiveKey="balance">
                                    <Nav className="nav-pills nav-fill nav-secondary gap-1 p-1 small bg-light rounded-pill shadow-sm" id="balanceWidgets">
                                        <Nav.Item>
                                            <Nav.Link eventKey="balance" className="rounded-pill">Balance</Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item>
                                            <Nav.Link eventKey="pending" className="rounded-pill">Pending</Nav.Link>
                                        </Nav.Item>
                                    </Nav>

                                    <Tab.Content className="mt-3" id="balanceWidgetsContent">
                                        <Tab.Pane eventKey="balance">
                                            <div className="d-flex gap-2">
                                                <div className="flex-grow-1">
                                                    <h5>$23,475.97</h5>
                                                    <p className="text-muted mb-0">14:35:21</p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                      <Select
                                                        id="choices-single-no-search2"
                                                        name="choices-single-no-search2"
                                                        defaultValue={[balanceOptions[3]]}
                                                        options={balanceOptions}>
                                                    </Select>
                                                </div>
                                            </div>
                                            <div className="pt-4 mt-4 border-top">
                                                <Row className="gy-3">
                                                    <Col md={4}>
                                                        <h6 className="mb-1">$120.48</h6>
                                                        <p className="text-muted mb-0">Daily volume</p>
                                                    </Col>
                                                    <Col md={4}>
                                                        <h6 className="mb-1">0.074</h6>
                                                        <p className="text-muted mb-0">BTC volume</p>
                                                    </Col>
                                                    <Col md={4}>
                                                        <h6 className="mb-1">0.64%</h6>
                                                        <p className="text-muted mb-0">% amount</p>
                                                    </Col>
                                                </Row>
                                            </div>
                                            <div className="hstack gap-2 mt-4">
                                                <button className="btn btn-primary w-100">Deposit</button>
                                                <button className="btn btn-outline-primary w-100">Withdraw</button>
                                            </div>
                                        </Tab.Pane>
                                        <Tab.Pane eventKey="pending">
                                            <div className="d-flex gap-2">
                                                <div className="flex-grow-1">
                                                    <h5>$14,941.26</h5>
                                                    <p className="text-muted mb-0">08:27:39</p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <Select
                                                        name="skillsInput"
                                                        defaultValue={[options[1]]}
                                                        options={options}>
                                                    </Select>
                                                </div>
                                            </div>
                                            <div className="pt-4 mt-4 border-top">
                                                <Row>
                                                    <Col md={4}>
                                                        <h6 className="mb-1">$97.11</h6>
                                                        <p className="text-muted mb-0">Daily volume</p>
                                                    </Col>
                                                    <Col md={4}>
                                                        <h6 className="mb-1">0.024</h6>
                                                        <p className="text-muted mb-0">BTC volume</p>
                                                    </Col>
                                                    <Col md={4}>
                                                        <h6 className="mb-1">0.87%</h6>
                                                        <p className="text-muted mb-0">% amount</p>
                                                    </Col>
                                                </Row>
                                            </div>
                                            <div className="hstack gap-2 mt-4">
                                                <Link to="/apps-crypto-transactions" className="btn btn-primary w-100">View Transaction</Link>
                                            </div>
                                        </Tab.Pane>
                                    </Tab.Content>
                                </Tab.Container>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col xxl={12} lg={6}>
                        <Card className="card-height-100">
                            <Card.Header className="d-flex align-items-center">
                                <h6 className="card-title mb-0 flex-grow-1">Recent Transaction</h6>
                                <div className="flex-shrink-0">
                                    <Link className="icon-link" to="/apps-crypto-transactions">
                                        View All <i className="bi bi-arrow-right"></i>
                                    </Link>
                                </div>
                            </Card.Header>
                            <Card.Body>
                                <ul className="list-unstyled vstack gap-3 mb-0">
                                    {(Transaction1Data || []).map((item: any, key: number) => (
                                        <li className="d-flex align-items-center gap-2 position-relative" key={key}>
                                            <Image src={item.img} alt="" className="avatar-xxs" />
                                            <div className="flex-grow-1">
                                                <Link to="#" className="stretched-link">
                                                    <h6 className="fs-sm mb-0">{item.name}</h6>
                                                </Link>
                                                <p className={`text-${item.color} fs-xs mb-0`}>{item.tag}</p>
                                            </div>
                                            <div className="text-end flex-shrink-0">
                                                <h6 className="fs-sm mb-0">${item.price}</h6>
                                                <p className="text-muted fs-xs mb-0">{item.date}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Col>
        </React.Fragment>


    )
}

export default RecentTransaction