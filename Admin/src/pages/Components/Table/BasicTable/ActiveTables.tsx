
import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { ActiveTable } from './BasicTableCode'
import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion'

const ActiveTables = () => {
  return (
    <React.Fragment>
        <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Active Tables"
                                description="Use <code>table-active</code> class to highlight a table row or cell."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <div className="table-responsive">
                                            <table className="table align-middle table-nowrap mb-0">
                                                <thead>
                                                    <tr>
                                                        <th scope="col" style={{width: "42px"}}>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="activetableCheck" />
                                                                <label className="form-check-label" htmlFor="activetableCheck"></label>
                                                            </div>
                                                        </th>
                                                        <th scope="col">Order ID</th>
                                                        <th scope="col">Shop</th>
                                                        <th scope="col">Customer</th>
                                                        <th scope="col">Price</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <th scope="row">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="activetableCheck01" />
                                                                <label className="form-check-label" htmlFor="activetableCheck01"></label>
                                                            </div>
                                                        </th>
                                                        <td>#541254265</td>
                                                        <td>Amezon</td>
                                                        <td>Cleo Carson</td>
                                                        <td>$4,521</td>
                                                        <td><Link to="/#"><i className="ri-download-2-line fs-xl lh-1 align-middle"></i></Link></td>
                                                    </tr>
                                                    <tr className="table-active">
                                                        <th scope="row">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="activetableCheck02" />
                                                                <label className="form-check-label" htmlFor="activetableCheck02"></label>
                                                            </div>
                                                        </th>
                                                        <td>#744145235</td>
                                                        <td>Shoppers</td>
                                                        <td>Juston Eichmann</td>
                                                        <td>$7,546</td>
                                                        <td><Link to="/#"><i className="ri-download-2-line fs-xl lh-1 align-middle"></i></Link></td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="activetableCheck03" />
                                                                <label className="form-check-label" htmlFor="activetableCheck03"></label>
                                                            </div>
                                                        </th>
                                                        <td>#9855126598</td>
                                                        <td>Flipkart</td>
                                                        <td>Bettie Johson</td>
                                                        <td>$1,350</td>
                                                        <td><Link to="/#"><i className="ri-download-2-line fs-xl lh-1 align-middle"></i></Link></td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" id="activetableCheck04" />
                                                                <label className="form-check-label" htmlFor="activetableCheck04"></label>
                                                            </div>
                                                        </th>
                                                        <td>#847512653</td>
                                                        <td>Shoppers</td>
                                                        <td className="table-active">Maritza Blanda</td>
                                                        <td>$4,521</td>
                                                        <td><Link to="/#"><i className="ri-download-2-line fs-xl lh-1 align-middle"></i></Link></td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ActiveTable />} height={275} />
                                </Tab.Pane>
                                </Tab.Content>
                                </Card>
                                </Col>
                                </Row>
                                </Tab.Container>
    </React.Fragment>
  )
}

export default ActiveTables