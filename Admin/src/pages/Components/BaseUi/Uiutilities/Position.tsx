import React from 'react';
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { PositionExample } from './UiUtilityCode'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const Position = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Position"
                                description={`Use below mentioned classes to arrange elements easily with the edge positioning utilities.The format is &#123;property&#125;-&#123;position&#125;.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <Row>
                                            <Col xl={4} sm={6}>
                                                <div>
                                                    <h5 className="fs-13">Arrange elements</h5>

                                                    <div className="position-relative p-5 bg-light m-3 border rounded" style={{ height: "180px" }}>
                                                        <div className="position-absolute top-0 start-0 avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-0 end-0 avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-50 start-50 avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute bottom-50 end-50 avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute bottom-0 start-0 avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute bottom-0 end-0 avatar-xs bg-dark rounded"></div>
                                                    </div>
                                                </div>
                                            </Col>

                                            <Col xl={4} sm={6}>
                                                <div className="mt-4 mt-sm-0">
                                                    <h5 className="fs-13 mb-4">Center elements</h5>

                                                    <div className="position-relative m-3 bg-light border rounded" style={{ height: "180px" }}>
                                                        <div className="position-absolute top-0 start-0 translate-middle avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-0 start-50 translate-middle avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-0 start-100 translate-middle avatar-xs bg-dark rounded"></div>

                                                        <div className="position-absolute top-50 start-0 translate-middle avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-50 start-50 translate-middle avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-50 start-100 translate-middle avatar-xs bg-dark rounded"></div>

                                                        <div className="position-absolute top-100 start-0 translate-middle avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-100 start-50 translate-middle avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-100 start-100 translate-middle avatar-xs bg-dark rounded"></div>
                                                    </div>
                                                </div>
                                            </Col>

                                            <Col xl={4} sm={6}>
                                                <div className="mt-4 mt-sm-0">
                                                    <h5 className="fs-13">Center elements</h5>

                                                    <div className="position-relative m-3 bg-light border rounded" style={{ height: "180px" }}>
                                                        <div className="position-absolute top-0 start-0 avatar-xs bg-dark rounded "></div>
                                                        <div className="position-absolute top-0 start-50 translate-middle-x avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-0 end-0 avatar-xs bg-dark rounded"></div>

                                                        <div className="position-absolute top-50 start-0 translate-middle-y avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-50 start-50 translate-middle avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute top-50 end-0 translate-middle-y avatar-xs bg-dark rounded"></div>

                                                        <div className="position-absolute bottom-0 start-0 avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute bottom-0 start-50 translate-middle-x avatar-xs bg-dark rounded"></div>
                                                        <div className="position-absolute bottom-0 end-0 avatar-xs bg-dark rounded"></div>
                                                    </div>
                                                </div>
                                            </Col>
                                        </Row>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<PositionExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default Position;