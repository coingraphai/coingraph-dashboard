import { AccordionsCode, AccordionsHeader } from '../../BaseUi/UiAccordions/Accordion';
import React from 'react'
import { Card, Col, Row, Tab, Table } from 'react-bootstrap'
import { Caption } from './BasicTableCode'

const Captions = () => {
  return (
    <React.Fragment>
        <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Captions"
                                description="You can also put the <code><caption></code> attribute on the top of the table with <code>caption-top</code> class."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                <div className="table-responsive">
                                            <Table className="table caption-top table-nowrap mb-0">
                                                <caption>List of users</caption>
                                                <thead className="table-light">
                                                    <tr>
                                                        <th scope="col">ID</th>
                                                        <th scope="col">Student</th>
                                                        <th scope="col">Course</th>
                                                        <th scope="col">Author</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td className="fw-medium">01</td>
                                                        <td>Milana Scot</td>
                                                        <td>UI/UX design</td>
                                                        <td>Mitchell Flores</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="fw-medium">02</td>
                                                        <td>Jassica Welsh</td>
                                                        <td>3d Animation</td>
                                                        <td>Dan Evgeni</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="fw-medium">03</td>
                                                        <td>Leslie Alexander</td>
                                                        <td>Logotype Design</td>
                                                        <td>Olimpia Jordan</td>
                                                    </tr>
                                                </tbody>
                                            </Table>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<Caption />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
    </React.Fragment>
  )
}

export default Captions