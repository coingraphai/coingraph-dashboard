import React from 'react';
import { Row, Col, Card, Tab } from 'react-bootstrap';
import { AvatarExample } from './UiImageCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const AvatarWithContent = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Avatar With Content"
                                description="Use <code>avatar-xxs, avatar-xs,avatar-sm,avatar-md,avatar-lg,avatar-xl</code> class to set different avatar content."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row className="g-3">
                                        <Col xxl={2} md={4} xs={6}>
                                            <div className="avatar-xxs mt-3">
                                                <div className="avatar-title rounded bg-primary-subtle text-primary fs-3xs">
                                                    XXS
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xxl={2} md={4} xs={6}>
                                            <div className="avatar-xs mt-3">
                                                <div className="avatar-title rounded bg-secondary-subtle text-secondary">
                                                    XS
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xxl={2} md={4} xs={6}>
                                            <div className="avatar-sm mt-3">
                                                <div className="avatar-title rounded bg-success-subtle text-success fs-md">
                                                    SM
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xxl={2} md={4} xs={6}>
                                            <div className="avatar-md mt-3">
                                                <div className="avatar-title rounded bg-info-subtle text-info fs-lg">
                                                    MD
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xxl={2} md={4} xs={6}>
                                            <div className="avatar-lg mt-3">
                                                <div className="avatar-title rounded bg-warning-subtle text-warning fs-3xl">
                                                    LG
                                                </div>
                                            </div>
                                        </Col>
                                        <Col xxl={2} md={4} xs={6}>
                                            <div className="avatar-xl mt-3">
                                                <div className="avatar-title rounded bg-danger-subtle text-danger fs-4xl">
                                                    XL
                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AvatarExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default AvatarWithContent