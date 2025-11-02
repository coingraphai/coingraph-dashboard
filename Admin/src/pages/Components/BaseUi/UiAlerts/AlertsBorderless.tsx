import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { AlertsExample } from "../UiAlerts/AlertsCode";

interface AlertProps {
    variant: string,
    name: string,
    discription: string
}

const AlertsBorderless = ({ alert }: any) => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Borderless Alerts"
                                description="Use the <code>border-0</code> class to set alert without border."
                            />
                            <Tab.Content as={Card.Body} className="pb-1">
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            {(alert || []).slice(0,4).map((value: AlertProps, inx: number) => (
                                                <React.Fragment key={inx}>
                                                    <h6>{value.name} Alert</h6>
                                                    <Alert key={inx} variant={value.variant} className="border-0" role="alert">
                                                        <div dangerouslySetInnerHTML={{ __html: value.discription }} />
                                                    </Alert>
                                                </React.Fragment>
                                            ))}
                                        </Col>
                                        <Col xl={6}>
                                            {(alert || []).slice(4,8).map((value: AlertProps, inx: number) => (
                                                <React.Fragment key={inx}>
                                                    <h6>{value.name} Alert</h6>
                                                    <Alert key={inx} variant={value.variant} className="border-0" role="alert">
                                                        <div dangerouslySetInnerHTML={{ __html: value.discription }} />
                                                    </Alert>
                                                </React.Fragment>
                                            ))}
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<AlertsExample />} height={305} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AlertsBorderless;