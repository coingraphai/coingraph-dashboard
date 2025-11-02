import { AccordionsCode, AccordionsHeader } from '../../BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, ProgressBar, Row, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { TableHeads } from './BasicTableCode'

const TableHead = () => {
  return (
    <React.Fragment>
         <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Table Head"
                                description="Use <code>table-light</code> or <code>table-dark</code> class to create <thead> appear light or dark."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <div className="table-responsive">
                                            <table className="table align-middle table-nowrap mb-0">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th scope="col">Student</th>
                                                        <th scope="col">Course</th>
                                                        <th scope="col">Author</th>
                                                        <th scope="col">Payment</th>
                                                        <th scope="col">Process</th>
                                                        <th scope="col">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>Milana Scot</td>
                                                        <td>UI/UX design</td>
                                                        <td>Mitchell Flores</td>
                                                        <td>$450</td>
                                                        <td>
                                                            <div className="progress progress-sm">
                                                                <ProgressBar className="progress-bar bg-success"  style={{width: "100%"}} ></ProgressBar>
                                                            </div>
                                                        </td>
                                                        <td><Link to="/#" className="link-success">Confirmed</Link></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Jassica Welsh</td>
                                                        <td>3d Animation</td>
                                                        <td>Dan Evgeni</td>
                                                        <td>$860</td>
                                                        <td>
                                                            <div className="progress progress-sm">
                                                                <ProgressBar className="progress-bar bg-warning"style={{width: "65%"}} ></ProgressBar>
                                                            </div>
                                                        </td>
                                                        <td><Link to="/#" className="link-warning">Waiting</Link></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Leslie Alexander</td>
                                                        <td>Logotype Design</td>
                                                        <td>Olimpia Jordan</td>
                                                        <td>$450</td>
                                                        <td>
                                                            <div className="progress progress-sm">
                                                                <ProgressBar className="progress-bar bg-warning"  style={{width: "35%"}}></ProgressBar>
                                                            </div>
                                                        </td>
                                                        <td><Link to="/#" className="link-warning">Waiting</Link></td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<TableHeads />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
    </React.Fragment>
  )
}

export default TableHead