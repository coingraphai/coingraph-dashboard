import React from "react";
import { Card, Col, Row, Tab, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { LoadMoreExample } from "../UiButtons/ButtonsCode";

const ButtonsLoadMore = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Load More Buttons"
                                description="Example of loading buttons."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col lg={6}>
                                            <div className="hstack flex-wrap gap-2 mb-3 mb-lg-0">
                                                <Button variant="outline-primary" className="btn-load">
                                                    <span className="d-flex align-items-center">
                                                        <span className="spinner-border flex-shrink-0" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </span>
                                                        <span className="flex-grow-1 ms-2">
                                                            Loading...
                                                        </span>
                                                    </span>
                                                </Button>
                                                <Button variant="success" type="button" className="btn-load">
                                                    <span className="d-flex align-items-center">
                                                        <span className="spinner-border flex-shrink-0" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </span>
                                                        <span className="flex-grow-1 ms-2">
                                                            Loading...
                                                        </span>
                                                    </span>
                                                </Button>
                                                <Button variant="outline-secondary" type="button" className="btn-load">
                                                    <span className="d-flex align-items-center">
                                                        <span className="spinner-grow flex-shrink-0" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </span>
                                                        <span className="flex-grow-1 ms-2">
                                                            Loading...
                                                        </span>
                                                    </span>
                                                </Button>
                                                <Button variant="danger" type="button" className="btn-load">
                                                    <span className="d-flex align-items-center">
                                                        <span className="spinner-grow flex-shrink-0" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </span>
                                                        <span className="flex-grow-1 ms-2">
                                                            Loading...
                                                        </span>
                                                    </span>
                                                </Button>
                                            </div>
                                        </Col>
                                        <Col lg={6}>
                                            <div className="d-flex flex-wrap gap-2 mb-3 mb-lg-0">
                                                <Button variant="outline-primary" className="btn-load">
                                                    <span className="d-flex align-items-center">
                                                        <span className="flex-grow-1 me-2">
                                                            Loading...
                                                        </span>
                                                        <span className="spinner-border flex-shrink-0" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </span>
                                                    </span>
                                                </Button>
                                                <Button variant="success" type="button" className="btn-load">
                                                    <span className="d-flex align-items-center">
                                                        <span className="flex-grow-1 me-2">
                                                            Loading...
                                                        </span>
                                                        <span className="spinner-border flex-shrink-0" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </span>
                                                    </span>
                                                </Button>
                                                <Button variant="outline-warning" type="button" className="btn-load">
                                                    <span className="d-flex align-items-center">
                                                        <span className="flex-grow-1 me-2">
                                                            Loading...
                                                        </span>
                                                        <span className="spinner-grow flex-shrink-0" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </span>
                                                    </span>
                                                </Button>
                                                <Button variant="info" type="button" className="btn-load">
                                                    <span className="d-flex align-items-center">
                                                        <span className="flex-grow-1 me-2">
                                                            Loading...
                                                        </span>
                                                        <span className="spinner-grow flex-shrink-0" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </span>
                                                    </span>
                                                </Button>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<LoadMoreExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default ButtonsLoadMore;