import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { DismissingAlertsExample } from "../UiAlerts/AlertsCode";

interface AlertProps {
    variant: string,
    name: string,
    discription: string
}

const AlertsDismissing = () => {

    const alert: AlertProps[] = [
        { variant: "primary", name: "Primary", discription: ` <strong> Hi! </strong> A simple <b>Dismissible Primary alert</b> —check it out!` },
        { variant: "secondary", name: "Secondary", discription: ` <strong> How are you! </strong> A simple <b>Dismissible secondary alert</b> —check it out!`, },
        { variant: "success", name: "Success", discription: `<strong> Yey! Everything worked! </strong> A simple <b>Dismissible success alert</b> —check it out!` },
        { variant: "danger", name: "Danger", discription: ` <strong> Something is very wrong! </strong> A simple <b>Dismissible danger alert</b> —check it out!` },
        { variant: "warning", name: "Warning", discription: ` <strong> Uh oh, something went wrong </strong> A simple <b>Dismissible warning alert</b> —check it out!` },
        { variant: "info", name: "Info", discription: ` <strong>Don't forget' it !</strong> A simple <b>Dismissible info alert</b> —check it out!` },
        { variant: "light", name: "Light", discription: `<strong>Mind Your Step!</strong> A simple <b>Dismissible light alert</b> —check it out!` },
        { variant: "dark", name: "Dark", discription: ` <strong>Did you know?</strong> A simple <b>Dismissible dark alert</b> —check it out!` },
    ];

    // const removeAlert = (ele: any) => {
    //     ele.closest("div").remove();
    // }
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Dismissing Alerts"
                                description="Use the <code>dismissible</code> class to add dismissing button to the alert."
                            />
                            <Tab.Content as={Card.Body} className="pb-1">
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            {(alert || []).slice(0, 4).map((value: AlertProps, inx: number) => (
                                                <React.Fragment key={inx}>
                                                    <h6>{value.name} Alert</h6>
                                                    <Alert key={inx} variant={value.variant} role="alert" dismissible>
                                                        <div dangerouslySetInnerHTML={{ __html: value.discription }} />
                                                        {/* <button type="button" className="btn-close" onClick={(e) => removeAlert(e.target)} /> */}
                                                    </Alert>
                                                </React.Fragment>
                                            ))}
                                        </Col>
                                        <Col xl={6}>
                                            {(alert || []).slice(4, 8).map((value: AlertProps, inx: number) => (
                                                <React.Fragment key={inx}>
                                                    <h6>{value.name} Alert</h6>
                                                    <Alert key={inx} variant={value.variant} role="alert" dismissible>
                                                        <div dangerouslySetInnerHTML={{ __html: value.discription }} />
                                                        {/* <button type="button" className="btn-close" onClick={(e) => removeAlert(e.target)} /> */}
                                                    </Alert>
                                                </React.Fragment>
                                            ))}
                                        </Col>
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<DismissingAlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AlertsDismissing;