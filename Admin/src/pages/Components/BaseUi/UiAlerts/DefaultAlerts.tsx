import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { AlertsExample } from "../UiAlerts/AlertsCode";

interface AlertProps {
    variant: string,
    name: string,
    discription: string
}

const DefaultAlerts = ({ alert }: any) => {

    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Default Alerts"
                                description="Use the <code>alert </code>class to show a default alert."
                            />
                            <Tab.Content as={Card.Body} className="pb-1">
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            {(alert || []).slice(0,4).map((value: AlertProps, index: number) => (
                                                <React.Fragment key={index}>
                                                    <h6>{value.name} Alert</h6>
                                                    <Alert variant={value.variant} role="alert" >
                                                        <div dangerouslySetInnerHTML={{ __html: value.discription }} />
                                                    </Alert>
                                                </React.Fragment>
                                            ))}
                                        </Col>
                                        <Col xl={6}>
                                            {(alert || []).slice(4,8).map((value: AlertProps, index: number) => (
                                                <React.Fragment key={index}>
                                                    <h6>{value.name} Alert</h6>
                                                    <Alert variant={value.variant} role="alert" >
                                                        <div dangerouslySetInnerHTML={{ __html: value.discription }} />
                                                    </Alert>
                                                </React.Fragment>
                                            ))}
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default DefaultAlerts;