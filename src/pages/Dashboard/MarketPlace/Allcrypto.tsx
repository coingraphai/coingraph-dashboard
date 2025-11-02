import { marketData } from 'Common/data/marketplaceData'
import React from 'react'
import { Card, Col, Dropdown, Row, Tab } from 'react-bootstrap'
import CommonTable from './CommonTable'
import PerformanceOverview from '../Analytics/PerformanceOverview'
import WeeklyVisitors from '../Analytics/WeeklyVisitors'
import SessionsbyCountry from '../Analytics/SessionsbyCountry'
import TrafficChannel from '../Analytics/TrafficChannel'
import SalesFunnel from '../Analytics/SalesFunnel'
import TopCountry from '../Analytics/TopCountry'
import SalesReport from '../Analytics/SalesReport'


const Allcrypto = ({ setEditagencies, setAgencieslist, handeleEditModal, agencieslist, handleSearch, crypto, loading }: any) => {

    return (
        <React.Fragment>
            <Tab.Pane id="allCryptoList" eventKey="allCryptoList" aria-labelledby="allCryptoList-tab" tabIndex={0}>
                {/* Widgets */}
                <Row>
                    {(marketData || []).map((widget: any, index: any) => (
                        <Col xl={3} sm={6} key={index}>
                            <Card className="icon-effect-widgets overflow-hidden">
                                <i className={`bi ${widget.icon} position-absolute icon`}></i>
                                <Card.Body>
                                    <Dropdown className="float-end">
                                        <Dropdown.Toggle className="arrow-none text-reset dropdown-btn" as="a" href="#">
                                            <i className="bi bi-three-dots-vertical"></i>
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu>
                                            <Dropdown.Item href="#">Current Years</Dropdown.Item>
                                            <Dropdown.Item href="#">Last Years</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                    <h6 className="fs-md">{widget.title}</h6>
                                    <div className="mt-4 pt-2">
                                        <h4>{widget.percentage}</h4>
                                        <p className="text-muted mb-0">
                                            <span className={`fw-medium text-${widget.color}`}>
                                                {widget.sinceLastMonth}
                                            </span>{" "}
                                            Since last month
                                        </p>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                {/* Table */}

                <Card>
                    <Card.Header className="d-flex align-items-center">
                        <h4 className="card-title flex-grow-1 mb-0">Crypto Currency</h4>
                        <div className="search-box flex-shrink-0">
                            <input type="text" className="form-control" placeholder="Search for coin, price etc... " defaultValue=''
                                onChange={(e: any) => handleSearch(e)}
                            />
                            <i className="ri-search-2-line search-icon"></i>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <CommonTable
                            loading={loading}
                            crypto={crypto}
                            pagesize={10}
                            pagination={true}
                            setEditagencies={setEditagencies}
                            setAgencieslist={setAgencieslist}
                            handeleEditModal={handeleEditModal}
                            agencieslist={agencieslist}
                            tableClass="table align-middle"
                            divClassName="table-responsive table-card"
                        />
                    </Card.Body>
                </Card>

                {/* Analytics Components Below Table */}
                <Row className="mt-4">
                    <PerformanceOverview />
                    <WeeklyVisitors />
                </Row>
                <Row>
                    <SessionsbyCountry />
                    <TrafficChannel />
                    <SalesFunnel />
                </Row>
                <Row>
                    <TopCountry />
                    <SalesReport />
                </Row>

            </Tab.Pane>
        </React.Fragment>
    )
}

export default Allcrypto
