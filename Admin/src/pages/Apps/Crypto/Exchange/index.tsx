import BreadCrumb from 'Common/BreadCrumb'
import { widgetexchange } from 'Common/data'
import React from 'react'
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import CoinandLive from './CoinandLive'

const Exchange = () => {
    document.title = "Exchange | Judia Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid={true} >
                <BreadCrumb iscustombreadcrumb={true} title='Exchange' pageTitle='Crypto' isCustomizer={true} />

                {/* widget */}
                <Row>
                    {widgetexchange.map((card: any, index: any) => (
                        <div key={index} className="col-xl-3 col-sm-6">
                            <Card className={`card-${card.color} overflow-hidden`}>
                                <div className="position-absolute top-0 right-0">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        version="1.1"
                                        xmlnsXlink="http://www.w3.org/1999/xlink"
                                        width="350"
                                        height="200"
                                        preserveAspectRatio="none"
                                        viewBox="0 0 350 200"
                                    >
                                        {/* SVG Paths */}
                                    </svg>
                                </div>
                                <Card.Body>
                                    <p className="fs-lg text-reset mb-4">{card.title}</p>
                                    <div className="display-6 mb-3">
                                        <i className={`ph ${card.icon}`}></i>
                                    </div>
                                    <h5 className="text-reset fw-medium mb-0">{card.value}</h5>
                                </Card.Body>
                            </Card>
                        </div>
                    ))}
                </Row>

                {/* Buy & Sell */}
                <Card>
                    <Card.Body>
                        <Row className="justify-content-center">
                            <Col lg={5}>
                                <div className="text-center">
                                    <h3 className="lh-base">
                                        <span className="fw-bold">Buy</span> and <span className="fw-bold">Sell</span> Coins at the{' '}
                                        <span className="text-primary-emphasis">Judia</span> without Additional Charges
                                    </h3>
                                    <p className="text-muted fs-md">Explore and learn more about everything from learning and global payments to scaling your team.</p>
                                </div>
                            </Col>
                        </Row>

                        <Form>
                            <Row className="gy-3 align-items-center justify-content-center">
                                <Col lg={3}>
                                    <Form.Control type="number" placeholder="00.00" defaultValue={10.875} />
                                </Col>
                                <Col lg={2}>
                                    <Form.Select>
                                        <option value="BTC">BTC</option>
                                        <option value="ETH">ETH</option>
                                        <option value="LTC">LTC</option>
                                        <option value="USD">USD</option>
                                        <option value="USDT">USDT</option>
                                        <option value="SOL">SOL</option>
                                        <option value="DASH">DASH</option>
                                    </Form.Select>
                                </Col>
                                <Col className="col-auto">
                                    <i className="ph ph-equals"></i>
                                </Col>
                                <Col lg={3}>
                                    <Form.Control type="number" placeholder="00.00" defaultValue={10.875} />
                                </Col>
                                <Col lg={2}>
                                    <Form.Select>
                                        <option value="BTC">BTC</option>
                                        <option value="ETH">ETH</option>
                                        <option value="LTC">LTC</option>
                                        <option value="USD">USD</option>
                                        <option value="USDT">USDT</option>
                                        <option value="SOL">SOL</option>
                                        <option value="DASH">DASH</option>
                                    </Form.Select>
                                </Col>
                                <Col lg={12}>
                                    <div className="mt-3 text-center">
                                        <Button variant="primary">Exchange Coin</Button>
                                    </div>
                                </Col>
                            </Row>
                        </Form>
                    </Card.Body>
                </Card>

                {/* Coin & Live */}
                <CoinandLive />

            </Container>
        </React.Fragment>
    )
}

export default Exchange