import React from 'react'
import { Card, Form, Tab } from 'react-bootstrap'
import CommonTable from './CommonTable'

const FutureMarket = ({ handeleEditModal, setAgencieslist, setEditagencies, crypto, handleSearch, loading }: any) => {
    return (
        <React.Fragment>
            <Tab.Pane id="futuresMarkets" eventKey="futuresMarkets" aria-labelledby="futuresMarkets-tab" tabIndex={0}>
                <Card>
                    <Card.Body>
                        <div className="d-flex align-items-center">
                            <h4 className="card-title flex-grow-1 mb-0">Futures Markets</h4>
                            <div className="search-box flex-shrink-0">
                                <Form.Control type="text" placeholder="Search for coin, price etc... " defaultValue=''
                                    onChange={(e: any) => handleSearch(e)}
                                />
                                <i className="ri-search-2-line search-icon"></i>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
                <CommonTable
                    loading={loading}
                    crypto={crypto}
                    pagination={false}
                    pagesize={5}
                    handeleEditModal={handeleEditModal}
                    setAgencieslist={setAgencieslist}
                    setEditagencies={setEditagencies}
                    tableClass="table table-custom align-middle table-borderless table-nowrap"
                    divClassName="table-responsive"
                />
            </Tab.Pane>
        </React.Fragment>
    )
}

export default FutureMarket
