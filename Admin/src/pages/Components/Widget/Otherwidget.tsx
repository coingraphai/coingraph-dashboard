import React from 'react'
import { Card, Col, Dropdown, Row, Table } from 'react-bootstrap'


import { customerfeedback, otherwidgetbrowser, selling } from 'Common/data';
import { Link } from 'react-router-dom';
import SimpleBar from 'simplebar-react';
import CustomDropdownToggle from 'Common/CustomDropdownToggle';

const Otherwidget = () => {

  return (
    <React.Fragment>
      <Row>
        <div className="col-12">
          <h5 className="text-decoration-underline mb-3 pb-1">Other Widgets</h5>
        </div>

        {/* Browser */}

        <Row>
          <Col xl={4} lg={6}>
            <Card id="networks">
              <Card.Header className=" d-flex">
                <h5 className="card-title mb-0 flex-grow-1">Browsers</h5>
                <div className="flex-shrink-0">
                  <Dropdown className="card-header-dropdown sortble-dropdown">
                    <Dropdown.Toggle as="a" href="#!" id="dropdown-basic" className='text-reset arrow-none' >
                      <span className="text-muted dropdown-title">Browsers<i className="bi bi-chevron-down ms-1"></i></span>
                    </Dropdown.Toggle>
                    <Dropdown.Menu className='dropdown-menu-end' >
                      <Dropdown.Item className="sort" data-sort="browsers">Browsers</Dropdown.Item>
                      <Dropdown.Item className="sort" data-sort="click">Click</Dropdown.Item>
                      <Dropdown.Item className="sort" data-sort="pageviews">Bounce Rate</Dropdown.Item>
                    </Dropdown.Menu >
                  </Dropdown>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="table-responsive">
                  <Table className="align-middle mb-0">
                    <thead className="table-active">
                      <tr>
                        <th className="sort cursor-pointer" data-sort="browsers">
                          Browsers
                        </th>
                        <th className="sort cursor-pointer text-center" data-sort="click">
                          Click
                        </th>
                        <th className="sort cursor-pointer text-center" data-sort="pageviews">
                          Bounce Rate
                        </th>
                      </tr>
                    </thead>
                    <tbody className="list">
                      {
                        (otherwidgetbrowser || []).map((item: any, key: any) => (
                          <tr key={key}>
                            <td>
                              <img src={item.pic} alt="" className="avatar-xxs" />
                              <span className="ms-2 browsers">{item.name}</span>
                            </td>
                            <td className="click text-center">
                              {item.click}
                            </td>
                            <td className="pageviews text-center">
                              {item.pageview}
                            </td>
                          </tr>
                        ))
                      }

                    </tbody>
                  </Table>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Best Selling */}
          <Col xl={4} lg={6}>
            <Card className="card-height-100">
              <Card.Header className="d-flex align-items-center">
                <h5 className="card-title mb-0 flex-grow-1">Best Selling Products</h5>
                <div className="flex-shrink-0">
                  <Dropdown>
                    <Dropdown.Toggle as={CustomDropdownToggle} href="#!" id="dropdown-basic" className='text-reset arrow-none card-header-dropdown' >
                      <span className="fw-semibold text-uppercase">Sort by: </span> <span className="text-muted dropdown-title">Today<i className="bi bi-chevron-down align-baseline ms-1"></i></span>
                    </Dropdown.Toggle>
                    <Dropdown.Menu align="end">
                      <Dropdown.Item href="#">Today</Dropdown.Item>
                      <Dropdown.Item href="#">Yesterday</Dropdown.Item>
                      <Dropdown.Item href="#">Last 7 Days</Dropdown.Item>
                      <Dropdown.Item href="#">Last 30 Days</Dropdown.Item>
                      <Dropdown.Item href="#">This Month</Dropdown.Item>
                      <Dropdown.Item href="#">Last Month</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </Card.Header>

              <Card.Body className='px-0'>

                <SimpleBar className="px-3" style={{ maxHeight: "385px" }}>
                  <div className="vstack gap-3">
                    {
                      (selling || []).map((item: any, key: any) => (
                        <div className="d-flex align-items-center gap-2" key={key}>
                          <div className="avatar-sm flex-shrink-0">
                            <div className="avatar-title bg-light rounded">
                              <img src={item.picture} alt="" className="avatar-xs" />
                            </div>
                          </div>
                          <div className="flex-grow-1">
                            <Link to="#!">
                              <h6 className="fs-md mb-2">{item.name}</h6>
                            </Link>
                            <ul className="hstack list-unstyled gap-2 mb-0 fs-sm fw-medium text-muted">
                              <li>
                                <i className="ph-star align-baseline"></i> {item.star}
                              </li>
                              <li>
                                <i className="ph-shopping-cart align-baseline"></i> {item.cart}
                              </li>
                            </ul>
                          </div>
                          <div className="text-end">
                            <h5 className="fs-md text-primary mb-0">{item.amount}</h5>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                </SimpleBar>

              </Card.Body>

            </Card>

          </Col>

          {/* customer feedback */}
          <Col xl={4} lg={6}>
            <Card>
              <Card.Header className="d-flex align-items-center">
                <h4 className="card-title mb-0 flex-grow-1">Customer Feedback</h4>
                <div className="flex-shrink-0">
                  <Link to="#!" className="text-muted">View All <i className="bi bi-chevron-right align-baseline"></i></Link>
                </div>
              </Card.Header>
              <Card.Body className="px-0">
                <SimpleBar style={{ maxHeight: "390px" }}>
                  {
                    customerfeedback.map((item: any, key: any) => (
                      <Card className="border-bottom rounded-0 shadow-none mb-0" key={key}>
                        <Card.Body className={item.padding}>
                          <div className="d-flex gap-2">
                            <div className="flex-shrink-0">
                              <img src={item.avatar} alt="" className="avatar-sm rounded" />
                            </div>
                            <div className="flex-grow-1">
                              <span className="text-muted clearfix float-end">{item.time}</span>
                              <h6 className="fs-md mb-1"><Link to="#!" className="text-reset">{item.name}</Link></h6>
                              <div className="text-warning mb-2 fs-xs">
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                              </div>
                              <p className="text-muted mb-0">" {item.description} "</p>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    ))
                  }
                </SimpleBar>
              </Card.Body>
            </Card>
          </Col>


        </Row>
      </Row>
    </React.Fragment>
  )
}

export default Otherwidget