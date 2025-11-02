import React from 'react'
import { Card, Col, Row, Tab } from 'react-bootstrap'
import { ZindexExample } from './UiUtilityCode'

// import Images
import avatar1 from 'assets/images/users/avatar-1.jpg'
import avatar2 from 'assets/images/users/avatar-2.jpg'
import avatar3 from 'assets/images/users/avatar-3.jpg'
import avatar4 from 'assets/images/users/avatar-4.jpg'
import avatar5 from 'assets/images/users/avatar-5.jpg'
import { AccordionsCode, AccordionsHeader } from '../UiAccordions/Accordion'

const Zindex = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Z-index"
                                description="Use our low-level <code>z-index</code> utilities to quickly change the stack level of an element or component."
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div className="position-relative z-1">
                                        <img src={avatar1} alt="" className="avatar-xxl rounded position-relative z-n1" />
                                        <img src={avatar2} alt="" className="avatar-xxl rounded position-relative z-0 ms-n5 mt-5" />
                                        <img src={avatar3} alt="" className="avatar-xxl rounded position-relative z-1 ms-n5" />
                                        <img src={avatar4} alt="" className="avatar-xxl rounded position-relative z-2 ms-n5 mt-5" />
                                        <img src={avatar5} alt="" className="avatar-xxl rounded position-relative z-3 ms-n5" />
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<ZindexExample />} height={250} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    )
}

export default Zindex;