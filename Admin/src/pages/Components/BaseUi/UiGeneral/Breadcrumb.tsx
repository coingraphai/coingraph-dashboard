import React from 'react';
import { Card, Col, Row, Breadcrumb, Tab } from 'react-bootstrap';
import { BreadcrumbExample } from './UiGeneralCode';
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const Breadcrumbs = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Breadcrumb"
                                description="Indicate the current page’s location within a navigational hierarchy"
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div>
                                        <Breadcrumb listProps={{ className: 'p-3 py-2 bg-light' }}>
                                            <Breadcrumb.Item href="#" className='breadcrumb-general'>Home</Breadcrumb.Item>
                                        </Breadcrumb>

                                        <Breadcrumb listProps={{ className: 'p-3 py-2 bg-light' }} >
                                            <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
                                            <Breadcrumb.Item className='breadcrumb-general'> Library </Breadcrumb.Item>
                                        </Breadcrumb>
                                        <Breadcrumb listProps={{ className: 'p-3 py-2 bg-light' }}>
                                            <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
                                            <Breadcrumb.Item href="#">Base UI</Breadcrumb.Item>
                                            <Breadcrumb.Item className='breadcrumb-general'> General </Breadcrumb.Item>
                                        </Breadcrumb>

                                        <Breadcrumb listProps={{ className: 'p-3 py-2 bg-light' }}>
                                            <Breadcrumb.Item href="#"><i className="ri-home-5-fill" /></Breadcrumb.Item>
                                            <Breadcrumb.Item href="#">Base UI</Breadcrumb.Item>
                                            <Breadcrumb.Item className='breadcrumb-general'> General </Breadcrumb.Item>
                                        </Breadcrumb>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<BreadcrumbExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default Breadcrumbs;