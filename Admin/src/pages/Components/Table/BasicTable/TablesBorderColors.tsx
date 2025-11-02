import { AccordionsCode, AccordionsHeader } from '../../BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Dropdown, Row, Tab } from 'react-bootstrap'
import { TablesBorderColor } from './BasicTableCode'

const TablesBorderColors = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Tables Border Colors"
                                description="Use <code>border-</code> class with color variation class to set table border color."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <div className="table-responsive">
                                            <table className="table table-bordered border-secondary table-nowrap align-middle mb-0">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">ID</th>
                                                        <th scope="col">Title</th>
                                                        <th scope="col">Status</th>
                                                        <th scope="col">Assignee</th>
                                                        <th scope="col">Price</th>
                                                        <th scope="col"></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td className="fw-medium">01</td>
                                                        <td>Implement new UX</td>
                                                        <td><span className="badge bg-primary-subtle text-primary">Backlog</span></td>
                                                        <td>Lanora Sandoval</td>
                                                        <td>$4,521</td>
                                                        <td>
                                                        <Dropdown>
                                                            <Dropdown.Toggle id="dropdownMenuLink1" variant='a' className='arrow-none'>
                                                                <i className="ri-more-2-fill"></i>
                                                            </Dropdown.Toggle>

                                                            <Dropdown.Menu aria-labelledby="dropdownMenuLink1">
                                                                <Dropdown.Item href="#">View</Dropdown.Item>
                                                                <Dropdown.Item href="#">Edit</Dropdown.Item>
                                                                <Dropdown.Item href="#">Delete</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="fw-medium">02</td>
                                                        <td>Design syntax</td>
                                                        <td><span className="badge bg-secondary-subtle text-secondary">In Progress</span></td>
                                                        <td>Calvin Garrett</td>
                                                        <td>$7,546</td>
                                                        <td>
                                                        <Dropdown>
                                                            <Dropdown.Toggle id="dropdownMenuLink1" variant='a' className='arrow-none'>
                                                                <i className="ri-more-2-fill"></i>
                                                            </Dropdown.Toggle>

                                                            <Dropdown.Menu aria-labelledby="dropdownMenuLink1">
                                                                <Dropdown.Item href="#">View</Dropdown.Item>
                                                                <Dropdown.Item href="#">Edit</Dropdown.Item>
                                                                <Dropdown.Item href="#">Delete</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="fw-medium">03</td>
                                                        <td>Configurable resources</td>
                                                        <td><span className="badge bg-success-subtle text-success">Done</span></td>
                                                        <td>Florence Guzman</td>
                                                        <td>$1,350</td>
                                                        <td>
                                                        <Dropdown>
                                                            <Dropdown.Toggle id="dropdownMenuLink1" variant='a' className='arrow-none'>
                                                                <i className="ri-more-2-fill"></i>
                                                            </Dropdown.Toggle>

                                                            <Dropdown.Menu aria-labelledby="dropdownMenuLink1">
                                                                <Dropdown.Item href="#">View</Dropdown.Item>
                                                                <Dropdown.Item href="#">Edit</Dropdown.Item>
                                                                <Dropdown.Item href="#">Delete</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td className="fw-medium">04</td>
                                                        <td>Implement extensions</td>
                                                        <td><span className="badge bg-secondary-subtle text-secondary">In Progress</span></td>
                                                        <td>Maritza Blanda</td>
                                                        <td>$4,521</td>
                                                        <td>
                                                        <Dropdown>
                                                            <Dropdown.Toggle id="dropdownMenuLink1" variant='a' className='arrow-none'>
                                                                <i className="ri-more-2-fill"></i>
                                                            </Dropdown.Toggle>

                                                            <Dropdown.Menu aria-labelledby="dropdownMenuLink1">
                                                                <Dropdown.Item href="#">View</Dropdown.Item>
                                                                <Dropdown.Item href="#">Edit</Dropdown.Item>
                                                                <Dropdown.Item href="#">Delete</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TablesBorderColor />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default TablesBorderColors