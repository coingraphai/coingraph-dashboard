import React from 'react'
import { Card, Form, Tab } from 'react-bootstrap'
import CommonTable from './CommonTable'

const Favourite = ({ handeleEditModal, setAgencieslist, setEditagencies, crypto, handleSearch, loading }: any) => {

  return (
    <React.Fragment>
      {/* Table */}
      <Tab.Pane id="favorites" eventKey="favorites" aria-labelledby="favorites-tab" tabIndex={0}>
        <Card>
          <Card.Body>
            <div className="d-flex align-items-center">
              <h4 className="card-title flex-grow-1 mb-0">Favorites Crypto Currency</h4>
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
          handeleEditModal={handeleEditModal}
          setAgencieslist={setAgencieslist}
          setEditagencies={setEditagencies}
          pagesize={5}
          tableClass="table table-custom align-middle table-borderless table-nowrap"
          divClassName="table-responsive"
        />
      </Tab.Pane>
    </React.Fragment >
  )
}

export default Favourite
