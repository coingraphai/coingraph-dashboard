import React from 'react';
import { Card, Col, Image, Tab } from 'react-bootstrap';
import { NestingExample } from './UiMediaCode';

import avatar2 from 'assets/images/users/avatar-2.jpg'
import avatar3 from 'assets/images/users/avatar-3.jpg'
import avatar4 from 'assets/images/users/avatar-4.jpg'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion';

const NestingExamples = () => {
    return (
        <React.Fragment>
            <Col xxl={12}>
                <Tab.Container defaultActiveKey="Preview">
                    <Card>
                        <AccordionsHeader
                            title="Nesting Example"
                            description="Media objects can be infinitely nested, though we suggest you stop at some point. Place nested <code>d-flex align-items-start</code> within the <code>flex-grow-1</code> of a parent media object."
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
                                            <div className="d-flex align-items-start text-muted mt-3">
                                                <div className="flex-shrink-0 me-3">
                                                    <Image src={avatar3} className="avatar-sm rounded" alt="..." />
                                                </div>
                                                <div className="flex-grow-1">
                                                    <h5 className="fs-md">Media heading</h5>
                                                    This is some content from a media component. You can replace this with any content and adjust it as needed.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-start text-muted">
                                        <div className="flex-shrink-0 me-3">
                                            <Image src={avatar4} className="avatar-sm rounded" alt="..." />
                                        </div>
                                        <div className="flex-grow-1">
                                            <h5 className="fs-md">Media heading</h5>
                                            This is some content from a media component. You can replace this with any content and adjust it as needed.
                                        </div>
                                    </div>
                                </div>
                            </Tab.Pane>
                            <Tab.Pane eventKey="HTML">
                                <AccordionsCode accordionscodes={<NestingExample />} height={310} />
                            </Tab.Pane>
                        </Tab.Content>
                    </Card>
                </Tab.Container>
            </Col>

        </React.Fragment >
    )
}

export default NestingExamples;