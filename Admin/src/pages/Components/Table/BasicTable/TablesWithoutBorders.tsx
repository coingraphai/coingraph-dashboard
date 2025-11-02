import { AccordionsCode, AccordionsHeader } from '../../BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Row, Tab, Table } from 'react-bootstrap'
import { TablesWithoutBorder } from './BasicTableCode'
import { Link } from 'react-router-dom'

const TablesWithoutBorders = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Tables Without Borders"
                                description="Use <code>table-borderless</code> to set a table without borders."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="table-responsive">
                                        <Table className="table table-borderless align-middle table-nowrap mb-0">
                                            <thead>
                                                <tr>
                                                    <th scope="col">ID</th>
                                                    <th scope="col">Name</th>
                                                    <th scope="col">Job Title</th>
                                                    <th scope="col">Date</th>
                                                    <th scope="col">Status</th>
                                                    <th scope="col"></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td className="fw-medium">01</td>
                                                    <td>Annette Black</td>
                                                    <td>Industrial Designer</td>
                                                    <td>10, Nov 2021</td>
                                                    <td><span className="badge bg-success-subtle text-success">Active</span></td>
                                                    <td>
                                                        <div className="hstack gap-3 fs-base">
                                                            <Link to="/#" className="link-primary"><i className="ri-settings-4-line"></i></Link>
                                                            <Link to="/#" className="link-danger"><i className="ri-delete-bin-5-line"></i></Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-medium">02</td>
                                                    <td>Bessie Cooper</td>
                                                    <td>Graphic Designer</td>
                                                    <td>13, Nov 2021</td>
                                                    <td><span className="badge bg-success-subtle text-success">Active</span></td>
                                                    <td>
                                                        <div className="hstack gap-3 fs-base">
                                                            <Link to="/#" className="link-primary"><i className="ri-settings-4-line"></i></Link>
                                                            <Link to="/#" className="link-danger"><i className="ri-delete-bin-5-line"></i></Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-medium">03</td>
                                                    <td>Leslie Alexander</td>
                                                    <td>Product Manager</td>
                                                    <td>17, Nov 2021</td>
                                                    <td><span className="badge bg-success-subtle text-success">Active</span></td>
                                                    <td>
                                                        <div className="hstack gap-3 fs-base">
                                                            <Link to="/#" className="link-primary"><i className="ri-settings-4-line"></i></Link>
                                                            <Link to="/#" className="link-danger"><i className="ri-delete-bin-5-line"></i></Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-medium">04</td>
                                                    <td>Lenora Sandoval</td>
                                                    <td>Applications Engineer</td>
                                                    <td>25, Nov 2021</td>
                                                    <td><span className="badge bg-danger-subtle text-danger">Disabled</span></td>
                                                    <td>
                                                        <div className="hstack gap-3 fs-base">
                                                            <Link to="/#" className="link-primary"><i className="ri-settings-4-line"></i></Link>
                                                            <Link to="/#" className="link-danger"><i className="ri-delete-bin-5-line"></i></Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </Table>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TablesWithoutBorder />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>

        </React.Fragment>
    )
}

export default TablesWithoutBorders