import { AccordionsCode, AccordionsHeader } from '../../BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Image, Row, Tab, Table } from 'react-bootstrap'
import { ResponsiveTable } from './BasicTableCode'
import { Link } from 'react-router-dom'

import img1 from 'assets/images/users/avatar-1.jpg'
import img3 from 'assets/images/users/avatar-3.jpg'
import img4 from 'assets/images/users/avatar-4.jpg'
import img5 from 'assets/images/users/avatar-5.jpg'
import img6 from 'assets/images/users/avatar-6.jpg'

const ResponsiveTables = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Small Tables"
                                description="Use <code>table-sm</code> class to create any table more compact by cutting all cell padding in half."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="table-responsive">
                                        <Table className="table align-middle table-nowrap mb-0">
                                            <thead className="table-light">
                                                <tr>
                                                    <th scope="col" style={{ width: "42px" }}>
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="responsivetableCheck" />
                                                            <label className="form-check-label" htmlFor="responsivetableCheck"></label>
                                                        </div>
                                                    </th>
                                                    <th scope="col">ID</th>
                                                    <th scope="col">Date</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col">Customer</th>
                                                    <th scope="col">Purchased</th>
                                                    <th scope="col">Revenue</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <th scope="row">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="responsivetableCheck01" />
                                                            <label className="form-check-label" htmlFor="responsivetableCheck01"></label>
                                                        </div>
                                                    </th>
                                                    <td><Link to="/#" className="fw-medium">#VZ2110</Link></td>
                                                    <td>10 Oct, 14:47</td>
                                                    <td className="text-success"><i className="ri-checkbox-circle-line fs-xl align-middle"></i> Paid</td>
                                                    <td>
                                                        <div className="d-flex gap-2 align-items-center">
                                                            <div className="flex-shrink-0">
                                                                <Image src={img3} alt="" className="avatar-xs rounded-circle" />
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                Jordan Kennedy
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>Mastering the grid</td>
                                                    <td>$9.98</td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="responsivetableCheck02" />
                                                            <label className="form-check-label" htmlFor="responsivetableCheck02"></label>
                                                        </div>
                                                    </th>
                                                    <td><Link to="/#" className="fw-medium">#VZ2109</Link></td>
                                                    <td>17 Oct, 02:10</td>
                                                    <td className="text-success"><i className="ri-checkbox-circle-line fs-xl align-middle"></i> Paid</td>
                                                    <td>
                                                        <div className="d-flex gap-2 align-items-center">
                                                            <div className="flex-shrink-0">
                                                                <Image src={img4} alt="" className="avatar-xs rounded-circle" />
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                Jackson Graham
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>Splashify</td>
                                                    <td>$270.60</td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="responsivetableCheck03" />
                                                            <label className="form-check-label" htmlFor="responsivetableCheck03"></label>
                                                        </div>
                                                    </th>
                                                    <td><Link to="/#" className="fw-medium">#VZ2108</Link></td>
                                                    <td>26 Oct, 08:20</td>
                                                    <td className="text-primary"><i className="ri-refresh-line fs-xl align-middle"></i> Refunded</td>
                                                    <td>
                                                        <div className="d-flex gap-2 align-items-center">
                                                            <div className="flex-shrink-0">
                                                                <Image src={img5} alt="" className="avatar-xs rounded-circle" />
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                Lauren Trujillo
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>Wireframing Kit for Figma</td>
                                                    <td>$145.42</td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="responsivetableCheck04" />
                                                            <label className="form-check-label" htmlFor="responsivetableCheck04"></label>
                                                        </div>
                                                    </th>
                                                    <td><Link to="/#" className="fw-medium">#VZ2107</Link></td>
                                                    <td>02 Nov, 04:52</td>
                                                    <td className="text-danger"><i className="ri-close-circle-line fs-xl align-middle"></i> Cancel</td>
                                                    <td>
                                                        <div className="d-flex gap-2 align-items-center">
                                                            <div className="flex-shrink-0">
                                                                <Image src={img6} alt="" className="avatar-xs rounded-circle" />
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                Curtis Weaver
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>Wireframing Kit for Figma</td>
                                                    <td>$170.68</td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">
                                                        <div className="form-check">
                                                            <input className="form-check-input" type="checkbox" value="" id="responsivetableCheck05" />
                                                            <label className="form-check-label" htmlFor="responsivetableCheck05"></label>
                                                        </div>
                                                    </th>
                                                    <td><Link to="/#" className="fw-medium">#VZ2106</Link></td>
                                                    <td>10 Nov, 07:20</td>
                                                    <td className="text-success"><i className="ri-checkbox-circle-line fs-xl align-middle"></i> Paid</td>
                                                    <td>
                                                        <div className="d-flex gap-2 align-items-center">
                                                            <div className="flex-shrink-0">
                                                                <Image src={img1} alt="" className="avatar-xs rounded-circle" />
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                Jason schuller
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>Splashify</td>
                                                    <td>$350.87</td>
                                                </tr>
                                            </tbody>
                                            <tfoot className="table-light">
                                                <tr>
                                                    <td colSpan={6}>Total</td>
                                                    <td>$947.55</td>
                                                </tr>
                                            </tfoot>
                                        </Table>

                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ResponsiveTable />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default ResponsiveTables