import React from 'react';
import { Card, Col, Image, Tab } from 'react-bootstrap';
import { DefultExample } from './UiMediaCode';


import avatar2 from 'assets/images/users/avatar-2.jpg'
import avatar3 from 'assets/images/users/avatar-3.jpg'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const Examples = () => {
    return (
        <React.Fragment>
            <Col xxl={12}>
                <Tab.Container defaultActiveKey="Preview">
                    <Card>
                        <AccordionsHeader
                            title="Examples"
                            description="Use few flex utilities that allow even more flexibility and customization than before."
                        />
                        <Tab.Content as={Card.Body}>
                            <Tab.Pane eventKey="Preview">
                                <div>
                                    <div className="d-flex align-items-start text-muted mb-4">
                                        <div className="flex-shrink-0 me-3">
                                            <Image src={avatar2} className="avatar-sm rounded" alt="..." />
                                        </div>

                                        <div className="flex-grow-1">
                                            <h5 className="fs-md">Media heading</h5>
                                            This is some content from a media component. You can replace this with any content and adjust it as needed.
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-start text-muted mb-4">
                                        <div className="flex-grow-1">
                                            <h5 className="fs-md">Media heading</h5>
                                            This is some content from a media component. You can replace this with any content and adjust it as needed.
                                        </div>
                                        <div className="flex-shrink-0 ms-3">
                                            <Image src={avatar3} className="avatar-sm rounded" alt="..." />
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-start text-muted">
                                        <div className="flex-shrink-0 me-3">
                                            <Image src={avatar2} className="avatar-sm rounded" alt="..." />
                                        </div>
                                        <div className="flex-grow-1">
                                            <h5 className="fs-md">Media heading</h5>
                                            This is some content from a media component. You can replace this with any content and adjust it as needed.
                                        </div>
                                    </div>
                                </div>
                            </Tab.Pane>
                            <Tab.Pane eventKey="HTML">
                                <AccordionsCode accordionscodes={<DefultExample />} height={333} />
                            </Tab.Pane>
                        </Tab.Content>
                    </Card>
                </Tab.Container>
            </Col>

        </React.Fragment >
    )
}

export default Examples;