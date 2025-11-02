import React from "react";
import { Card, Col, Row, Tab, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { CustomToggleExample } from "../UiButtons/ButtonsCode";

const ButtonsCustomToggle = () => {

    const toggleBtn = (ele: any) => {
        if (ele.closest("button").classList.contains("active")) {
            ele.closest("button").classList.remove("active");
        } else {
            ele.closest("button").classList.add("active");
        }
    };

    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Custom Toggle Buttons"
                                description="Example of toggle buttons."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col lg={6}>
                                            <div className="d-flex flex-wrap align-items-center gap-2">
                                                <Button variant="primary" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on"><i className="ri-alarm-line align-bottom"></i> Active</span>
                                                    <span className="icon-off">Unactive</span>
                                                </Button>
                                                <Button variant="secondary" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on"><i className="ri-user-add-line align-bottom me-1"></i> Connect</span>
                                                    <span className="icon-off"><i className="ri-check-fill align-bottom me-1"></i> Unconnect</span>
                                                </Button>
                                                <Button variant="success" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on"><i className="ri-thumb-up-line align-bottom me-1"></i> Yes</span>
                                                    <span className="icon-off"><i className="ri-thumb-down-line align-bottom me-1"></i> No</span>
                                                </Button>
                                                <Button variant="warning" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on"><i className="ri-add-line align-bottom me-1"></i> Follow</span>
                                                    <span className="icon-off"><i className="ri-user-unfollow-line align-bottom me-1"></i> Unfollow</span>
                                                </Button>
                                                <Button variant="danger" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on">On</span>
                                                    <span className="icon-off">Off</span>
                                                </Button>
                                                <Button variant="dark" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on"><i className="ri-bookmark-line align-bottom me-1"></i> Bookmark</span>
                                                    <span className="icon-off"><i className="ri-bookmark-3-fill align-bottom me-1"></i> Unbookmark</span>
                                                </Button>
                                            </div>
                                        </Col>
                                        <Col lg={6}>
                                            <div className="d-flex flex-wrap align-items-center gap-2">
                                                <Button variant="outline-primary" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on">Active</span>
                                                    <span className="icon-off">Unactive</span>
                                                </Button>
                                                <Button variant="outline-secondary" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on"><i className="ri-add-line align-bottom me-1"></i> Follow</span>
                                                    <span className="icon-off"><i className="ri-user-unfollow-line align-bottom me-1"></i> Unfollow</span>
                                                </Button>
                                                <Button variant="outline-success" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on">On</span>
                                                    <span className="icon-off">Off</span>
                                                </Button>
                                                <Button variant="subtle-warning" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on">Follow</span>
                                                    <span className="icon-off">Unfollow</span>
                                                </Button>
                                                <Button variant="subtle-danger" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on">On</span>
                                                    <span className="icon-off">Off</span>
                                                </Button>
                                                <Button variant="dark" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
                                                    <span className="icon-on"><i className="ri-bookmark-line align-bottom"></i></span>
                                                    <span className="icon-off"><i className="ri-bookmark-3-fill align-bottom"></i></span>
                                                </Button>
                                            </div>
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CustomToggleExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default ButtonsCustomToggle;