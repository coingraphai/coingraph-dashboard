import React from 'react'
import { Card, Form, Tab } from 'react-bootstrap'
import CommonTable from './CommonTable'

const Spotmarket = ({ handeleEditModal, setAgencieslist, setEditagencies, crypto, handleSearch, loading }: any) => {
  return (
    <React.Fragment>
      <Tab.Pane id="spotMarkets" eventKey="spotMarkets" aria-labelledby="spotMarkets-tab" tabIndex={0}>
        <Card>
          <Card.Header className="d-flex align-items-center">
            <h4 className="card-title flex-grow-1 mb-0">Spot Markets</h4>
            <div className="search-box flex-shrink-0">
              <Form.Control type="text" placeholder="Search for coin, price etc... " defaultValue=''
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
              handeleEditModal={handeleEditModal}
              setAgencieslist={setAgencieslist}
              setEditagencies={setEditagencies}
              tableClass="table align-middle"
              divClassName="table-responsive table-card"
            />
          </Card.Body>
        </Card>
      </Tab.Pane>
    </React.Fragment>
  )
}

export default Spotmarket
