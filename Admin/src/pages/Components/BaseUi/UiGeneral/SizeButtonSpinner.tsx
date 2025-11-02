import React from 'react'
import { Button, Card, Col, Row, Spinner, Tab } from 'react-bootstrap'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion'
import { SpinnersSizeExample, SpinnersButtonsExample } from './UiGeneralCode'

const SizeButtonSpinner = () => {
    return (
        <React.Fragment>
            <Row>
                <Col lg={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Spinners Size"
                                description="Add <code>.spinner-border-sm</code> and
                                <code> .spinner-grow-sm</code> to make a smaller spinner that can quickly be used
                                within other components."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">

                                    <div className="d-flex gap-4">
                                        <Spinner animation='border' className=" spinner-border-sm" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </Spinner>
                                        <Spinner animation='grow' className=" spinner-grow-sm" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </Spinner>

                                        <Spinner animation='border' style={{ width: "3rem", height: "3rem" }} role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </Spinner>
                                        <Spinner animation='grow' style={{ width: "3rem", height: "3rem" }} role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </Spinner>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SpinnersSizeExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>


                <Col lg={6}>
                    <Tab.Container defaultActiveKey="Preview">
                        <Card>
                            <AccordionsHeader
                                title="Spinners Buttons"
                                description="Use spinners within buttons to indicate an action is currently
                                processing or taking place. You may also swap the text out of the spinner
                                element and utilize button text as needed."
                            />

                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="d-flex gap-2">
                                        <Button variant='primary' disabled>
                                            <Spinner animation='border' className="spinner-border-sm" role="status"
                                                aria-hidden="true"></Spinner>
                                            <span className="visually-hidden">Loading...</span>
                                        </Button>
                                        <Button variant='primary' disabled>
                                            <Spinner animation='border' className=" spinner-border-sm" role="status"
                                                aria-hidden="true"></Spinner> Loading...
                                        </Button>
                                        <Button variant='primary' disabled>
                                            <Spinner animation='grow' className="spinner-grow-sm" role="status"
                                                aria-hidden="true"></Spinner>
                                            <span className="visually-hidden">Loading...</span>
                                        </Button>
                                        <Button variant='primary' disabled>
                                            <Spinner animation='grow' className=" spinner-grow-sm" role="status"
                                                aria-hidden="true"></Spinner> Loading...
                                        </Button>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<SpinnersButtonsExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Tab.Container>
                </Col>

            </Row>
        </React.Fragment >
    )
}

export default SizeButtonSpinner