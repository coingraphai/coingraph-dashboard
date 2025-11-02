import { AccordionsCode, AccordionsHeader } from '../../BaseUi/UiAccordions/Accordion'
import React from 'react'
import { Card, Col, Row, Tab, Table } from 'react-bootstrap'
import { Variant } from './BasicTableCode'

const Variants = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Variants"
                                description="Use <code>table-</code> className with below-mentioned color variation class within <tr> to set color on table row."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="table-responsive">
                                        <Table className="table table-nowrap mb-0">
                                            <thead>
                                                <tr>
                                                    <th scope="col">#</th>
                                                    <th scope="col">Name</th>
                                                    <th scope="col">Position</th>
                                                    <th scope="col">Department</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>Default</td>
                                                    <td>Monkey Karry</td>
                                                    <td>Medical Specialist</td>
                                                    <td>Orthopedics</td>
                                                </tr>
                                                <tr className="table-primary">
                                                    <td>Primary</td>
                                                    <td>James White</td>
                                                    <td>Medical Assistant</td>
                                                    <td>Surgery</td>
                                                </tr>
                                                <tr className="table-secondary">
                                                    <td>Secondary</td>
                                                    <td>Aaron James</td>
                                                    <td>Medical Specialist</td>
                                                    <td>Neurology</td>
                                                </tr>
                                                <tr className="table-success">
                                                    <td>Success</td>
                                                    <td>Bettie Johson</td>
                                                    <td>Medical Specialist</td>
                                                    <td>Cardiology</td>
                                                </tr>
                                                <tr className="table-danger">
                                                    <td>Danger</td>
                                                    <td>Bessie Cooper</td>
                                                    <td>Medical Assistant</td>
                                                    <td>Surgery</td>
                                                </tr>
                                                <tr className="table-warning">
                                                    <td>Warning</td>
                                                    <td>Lenora Sandoval</td>
                                                    <td>Medical Assistant</td>
                                                    <td>Cardiology</td>
                                                </tr>
                                                <tr className="table-info">
                                                    <td>Info</td>
                                                    <td>Eric Pierce</td>
                                                    <td>Medical Specialist</td>
                                                    <td>Neurology</td>
                                                </tr>
                                                <tr className="table-light">
                                                    <td>Light</td>
                                                    <td>Ruth Zimmermann</td>
                                                    <td>Medical Specialist</td>
                                                    <td>Neurology</td>
                                                </tr>
                                                <tr className="table-dark">
                                                    <td>Dark</td>
                                                    <td>Leslie Alexander</td>
                                                    <td>Medical Assistant</td>
                                                    <td>Cardiology</td>
                                                </tr>
                                            </tbody>
                                        </Table>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<Variant />} height={275} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>

        </React.Fragment>
    )
}

export default Variants