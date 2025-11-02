import { AccordionsCode, AccordionsHeader } from '../../BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { CardTable } from './BasicTableCode'

const CardTables = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Card Tables"
                                description="Use <code>table-card</code> class to show card-based table within a <tbody>."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="table-responsive table-card">
                                        <table className="table align-middle table-nowrap mb-0">
                                            <thead className="table-light">
                                                <tr>
                                                    <th scope="col" style={{ width: "46px" }}>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="tableCheck" />
                                                            <label className="form-check-label" htmlFor="tableCheck"></label>
                                                        </div>
                                                    </th>
                                                    <th scope="col">ID</th>
                                                    <th scope="col">Name</th>
                                                    <th scope="col">Date</th>
                                                    <th scope="col">Total</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col" style={{ width: "150px" }}>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="tableCheck01" />
                                                            <label className="form-check-label" htmlFor="tableCheck01"></label>
                                                        </div>
                                                    </td>
                                                    <td><Link to="/#" className="fw-medium">#VL2110</Link></td>
                                                    <td>William Elmore</td>
                                                    <td>07 Oct, 2021</td>
                                                    <td>$24.05</td>
                                                    <td><span className="badge bg-success">Paid</span></td>
                                                    <td>
                                                        <button type="button" className="btn btn-sm btn-light">Details</button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="tableCheck02" />
                                                            <label className="form-check-label" htmlFor="tableCheck02"></label>
                                                        </div>
                                                    </td>
                                                    <td><Link to="/#" className="fw-medium">#VL2109</Link></td>
                                                    <td>Georgie Winters</td>
                                                    <td>07 Oct, 2021</td>
                                                    <td>$26.15</td>
                                                    <td><span className="badge bg-success">Paid</span></td>
                                                    <td>
                                                        <button type="button" className="btn btn-sm btn-light">Details</button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="tableCheck03" />
                                                            <label className="form-check-label" htmlFor="tableCheck03"></label>
                                                        </div>
                                                    </td>
                                                    <td><Link to="/#" className="fw-medium">#VL2108</Link></td>
                                                    <td>Whitney Meier</td>
                                                    <td>06 Oct, 2021</td>
                                                    <td>$21.25</td>
                                                    <td><span className="badge bg-danger">Refund</span></td>
                                                    <td>
                                                        <button type="button" className="btn btn-sm btn-light">Details</button>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="tableCheck04" />
                                                            <label className="form-check-label" htmlFor="tableCheck04"></label>
                                                        </div>
                                                    </td>
                                                    <td><Link to="/#" className="fw-medium">#VL2107</Link></td>
                                                    <td>Justin Maier</td>
                                                    <td>05 Oct, 2021</td>
                                                    <td>$25.03</td>
                                                    <td><span className="badge bg-success">Paid</span></td>
                                                    <td>
                                                        <button type="button" className="btn btn-sm btn-light">Details</button>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CardTable />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default CardTables