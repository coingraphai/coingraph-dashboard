import React from 'react';
import { Row, Col, Card, Image, Tab, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { AvatarGroupExample } from './UiImageCode';

// import Images
import avatar2 from 'assets/images/users/avatar-2.jpg'
import avatar3 from 'assets/images/users/avatar-3.jpg'
import avatar4 from 'assets/images/users/avatar-4.jpg'
import avatar5 from 'assets/images/users/avatar-5.jpg'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const AvatarGroup = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Avatar Group"
                                description=""
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col lg={6}>
                                            <div className="mt-lg-0 mt-3">
                                                <p className="text-muted">Use <code>avatar-group</code> class to show avatar images with the group.</p>
                                                <div className="avatar-group">
                                                    <div className="avatar-group-item">
                                                        <Image src={avatar4} alt="" className="rounded-circle avatar-sm" />
                                                    </div>
                                                    <div className="avatar-group-item">
                                                        <Image src={avatar5} alt="" className="rounded-circle avatar-sm" />
                                                    </div>
                                                    <div className="avatar-group-item">
                                                        <div className="avatar-sm">
                                                            <div className="avatar-title rounded-circle bg-light text-primary">
                                                                A
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="avatar-group-item">
                                                        <Image src={avatar2} alt="" className="rounded-circle avatar-sm" />
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>

                                        <Col lg={6}>
                                            <div className="mt-lg-0 mt-3">
                                                <p className="text-muted">Use <code>avatar-group</code> class with <code>data-bs-toggle="tooltip"</code> to show avatar group images with tooltip.</p>
                                                <div className="avatar-group">
                                                    <Link to="#" className="avatar-group-item">
                                                        <OverlayTrigger
                                                            placement="top"
                                                            overlay={<Tooltip id="button-tooltip"> Christi </Tooltip>}
                                                        >
                                                            <Image src={avatar4} alt="" className="rounded-circle avatar-sm" />
                                                        </OverlayTrigger>
                                                    </Link>
                                                    <Link to="#" className="avatar-group-item">
                                                        <OverlayTrigger
                                                            placement="top"
                                                            overlay={<Tooltip id="button-tooltip"> Frank Hook </Tooltip>}
                                                        >
                                                            <Image src={avatar3} alt="" className="rounded-circle avatar-sm" />
                                                        </OverlayTrigger>
                                                    </Link>
                                                    <Link to="#" className="avatar-group-item">
                                                        <OverlayTrigger
                                                            placement="top"
                                                            overlay={<Tooltip id="button-tooltip"> Christi </Tooltip>}
                                                        >
                                                            <div className="avatar-sm">
                                                                <div className="avatar-title rounded-circle bg-light text-primary">
                                                                    C
                                                                </div>
                                                            </div>
                                                        </OverlayTrigger>
                                                    </Link>

                                                    <Link to="#" className="avatar-group-item">
                                                        <OverlayTrigger
                                                            placement="top"
                                                            overlay={<Tooltip id="button-tooltip"> MORE </Tooltip>}
                                                        >
                                                            <div className="avatar-sm">
                                                                <div className="avatar-title rounded-circle">
                                                                    2+
                                                                </div>
                                                            </div>
                                                        </OverlayTrigger>
                                                    </Link>

                                                </div>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AvatarGroupExample />} height={240} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default AvatarGroup