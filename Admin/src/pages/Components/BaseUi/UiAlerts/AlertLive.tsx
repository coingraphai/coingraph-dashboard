import React, { useState } from "react";
import { Card, Col, Row, Tab, Alert, Button } from "react-bootstrap";
import { AccordionsCode, AccordionsHeader } from "../UiAccordions/Accordion";
import { LiveAlertExample } from "../UiAlerts/AlertsCode";

const AlertLive = () => {
    const [liveAlertPlaceholder, setLiveAlertPlaceholder] = useState<boolean>(false);

    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col xxl={12}>
                        <Card>
                            <AccordionsHeader
                                title="Live Alert Example"
                                description={`Click the Show live alert button to show an alert on button click.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <div id="liveAlertPlaceholder">
                                        <Alert show={liveAlertPlaceholder} variant="success" onClose={() => setLiveAlertPlaceholder(!liveAlertPlaceholder)} dismissible>
                                            Nice, you triggered this alert message!
                                        </Alert>
                                    </div>
                                    <Button type="button" variant="primary" id="liveAlertBtn" onClick={() => setLiveAlertPlaceholder(!liveAlertPlaceholder)}>Show live alert</Button>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<LiveAlertExample />} height={63} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment>
    );
}

export default AlertLive;