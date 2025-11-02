import { IntegrationData } from 'Common/data'
import React from 'react'
import { Card, Col, Image, Row, Tab } from 'react-bootstrap'

const Integration = () => {
    return (
        <React.Fragment>
            <Tab.Pane eventKey="integration-tab" className="fade show">
                <h6 className="card-title">Integration</h6>
                <Row>
                    {(IntegrationData || []).map ((item:any, key:number) => (
                    <Col lg={4} key={item.id}>
                        <Card className="border">
                            <Card.Body>
                                <div className="form-check form-switch float-end">
                                    <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault10" defaultValue=''/>
                                </div>
                                <div className="avatar-sm">
                                    <div className={`avatar-title bg-${item.color}-subtle rounded-1`}>
                                        <Image src={item.img} alt="gitlab" className="avatar-xxs"/>
                                    </div>
                                </div>
                                <div className="mt-3">
                                    <h5 className="fs-lg">{item.title}</h5>
                                    <p className="text-muted mb-0">{item.pera}</p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    ))}
                    </Row>
            </Tab.Pane>
        </React.Fragment>
    )
}

export default Integration