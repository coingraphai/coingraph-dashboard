import { WidgetData } from 'Common/data/cryptoData'
import React from 'react'
import { Card, Col, Dropdown, Image, Row } from 'react-bootstrap'
import CountUp from 'react-countup'
import { Link } from 'react-router-dom'
import eth from 'assets/images/svg/crypto-icons/eth.svg'
import { EthereumChart } from './Charts'
import RecentTransaction from './RecentTransaction'

const Widgets = () => {
    return (
        <React.Fragment>
            <Col xxl={9} >
                <Row>
                    {(WidgetData || []).map((item: any, key: number) => (
                        <Col sm={6} className="col-xxl" key={key}>
                            <Card className="overflow-hidden">
                                <Card.Body>
                                    <span className={`badge bg-${item.color}-subtle text-${item.color} float-end`}><i className={`bi bi-${item.icon}`}></i> {item.persent}%</span>
                                    <Link to="/#"><h5 className="fs-lg mb-1">{item.name}</h5></Link>
                                    <p className="text-muted fs-xs mb-4">{item.tag}</p>
                                    <h4 className="mb-0">$<CountUp className="counter-value" start={0} end={item.end} decimal='.' decimals={2}></CountUp> <small className="fw-normal text-muted fs-xs">USD</small></h4>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
                <Card>
                    <Card.Header>
                        <div className="d-flex flex-wrap gap-2 align-items-center">
                            <Image src={eth} alt="ETH" className="avatar-xs flex-shrink-0" />
                            <div className="flex-grow-1">
                                <h5 className="fs-lg mb-0">Ethereum</h5>
                                <p className="text-muted xs-sm mb-0">Social Chain</p>
                            </div>
                            <div className="flex-shrink-0">
                                <div className="d-flex gap-3">
                                    <div className="flex-shrink-0">
                                        <p className="text-muted xs-sm mb-1">Price</p>
                                        <h5 className="fs-lg mb-0">$1,818.98</h5>
                                    </div>
                                    <div className="vr"></div>
                                    <div className="flex-shrink-0">
                                        <p className="text-muted xs-sm mb-1">24h change</p>
                                        <h5 className="fs-lg mb-0">$1,472.12</h5>
                                    </div>
                                    <div className="vr"></div>
                                    <div className="flex-shrink-0">
                                        <p className="text-muted xs-sm mb-1">24h volume</p>
                                        <h5 className="fs-lg mb-0">11,748.77</h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <div className="d-flex gap-2 align-items-center flex-wrap">
                            <ul className="list-unstyled crypto-chart-menu d-inline-flex gap-3 flex-wrap p-1 bg-light rounded-pill flex-shrink-0">
                                <li>
                                    <Link to="#" className="avatar-xs btn fs-2xs fw-medium rounded-circle d-flex align-items-center flex-shrink-0 justify-content-center active">
                                        15M
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#" className="avatar-xs btn fs-2xs fw-medium rounded-circle d-flex align-items-center flex-shrink-0 justify-content-center">
                                        1H
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#" className="avatar-xs btn fs-2xs fw-medium rounded-circle d-flex align-items-center flex-shrink-0 justify-content-center">
                                        6H
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#" className="avatar-xs btn fs-2xs fw-medium rounded-circle d-flex align-items-center flex-shrink-0 justify-content-center">
                                        12H
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#" className="avatar-xs btn fs-2xs fw-medium rounded-circle d-flex align-items-center flex-shrink-0 justify-content-center">
                                        1D
                                    </Link>
                                </li>
                            </ul>
                            <ul className="list-unstyled crypto-chart-menu d-inline-flex gap-3 flex-wrap p-1 bg-light rounded-pill me-auto">
                                <li>
                                    <Link to="#" className="avatar-xs btn fs-2xs fw-medium rounded-circle d-flex align-items-center flex-shrink-0 justify-content-center active">
                                        <i className="bi bi-sliders"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#" className="avatar-xs btn fs-2xs fw-medium rounded-circle d-flex align-items-center flex-shrink-0 justify-content-center">
                                        <i className="ph ph-chart-bar-horizontal"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="#" className="avatar-xs btn fs-2xs fw-medium rounded-circle d-flex align-items-center flex-shrink-0 justify-content-center">
                                        <i className="bi bi-bar-chart"></i>
                                    </Link>
                                </li>
                            </ul>
                            <div className="flex-shrink-0">
                                <Dropdown>
                                        <Dropdown.Toggle id="date-filter-dropdown" className='btn-subtle-secondary btn-icon arrow-none'>
                                            <i className="bi bi-gear"></i>
                                        </Dropdown.Toggle>

                                        <Dropdown.Menu align="end">
                                            <Dropdown.Item href="#">Today</Dropdown.Item>
                                            <Dropdown.Item href="#">Yesterday</Dropdown.Item>
                                            <Dropdown.Item href="#">This Month</Dropdown.Item>
                                            <Dropdown.Item href="#">Last Month</Dropdown.Item>
                                            <Dropdown.Item href="#">This Year</Dropdown.Item>
                                            <Dropdown.Item href="#">Last Year</Dropdown.Item>
                                        </Dropdown.Menu>
                                   
                                </Dropdown>
                            </div>
                        </div>
                        <EthereumChart dataColors='["--tb-success", "--tb-danger"]'/>
                    </Card.Body>
                </Card>
            </Col>
            <RecentTransaction/>
        </React.Fragment >
    )
}

export default Widgets