import React from "react";
import { Card, Col, Row, Tab, Alert } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { LinkColorAlertsExample } from "../UiAlerts/AlertsCode";

interface AlertProps {
    variant: string,
    name: string,
    discription: string
}

const AlertsLinkColor = () => {

    const alert: AlertProps[] = [
        { variant: "primary", name: "Primary", discription: ` A simple Primary alert with <Link to="/#" className="alert-link">an example link</Link>. Give it a click if you like.` },
        { variant: "secondary", name: "Secondary", discription: `A simple Secondary alert with <Link to="/#" className="alert-link">an example link</Link>. Give it a click if you like.`, },
        { variant: "success", name: "Success", discription: ` A simple Success alert with <Link to="/#" className="alert-link">an example link</Link>. Give it a click if you like.` },
        { variant: "danger", name: "Danger", discription: ` A simple Danger alert with <Link to="/#" className="alert-link">an example link</Link>. Give it a click if you like.` },
        { variant: "warning", name: "Warning", discription: `  A simple Warning alert with <Link to="/#" className="alert-link">an example link</Link>. Give it a click if you like.` },
        { variant: "info", name: "Info", discription: ` A simple Info alert with <Link to="/#" className="alert-link">an example link</Link>. Give it a click if you like.` },
        { variant: "light", name: "Light", discription: ` A simple Light alert with <Link to="/#" className="alert-link">an example link</Link>. Give it a click if you like.` },
        { variant: "dark", name: "Dark", discription: ` A simple Dark alert with <Link to="/#" className="alert-link text-reset">an example link</Link>. Give it a click if you like.` },
    ]
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Link Color Alerts"
                                description={`Use the <code>alert-link</code> class at &lt;Alert.Link&gt; tag to show matching colored links within the given alert.`}
                            />
                            <Tab.Content as={Card.Body} className="pb-1">
                                <Tab.Pane eventKey="Preview">
                                    <Row>
                                        <Col xl={6}>
                                            {(alert || []).slice(0, 4).map((value: AlertProps, index: number) => (
                                                <React.Fragment key={index}>
                                                    <h6>{value.name} Alert</h6>
                                                    <Alert variant={value.variant} role="alert" >
                                                        <div dangerouslySetInnerHTML={{ __html: value.discription }} />
                                                    </Alert>
                                                </React.Fragment>
                                            ))}
                                        </Col>
                                        <Col xl={6}>
                                            {(alert || []).slice(4, 8).map((value: AlertProps, index: number) => (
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
                                    <AccordionsCode accordionscodes={<LinkColorAlertsExample />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AlertsLinkColor;