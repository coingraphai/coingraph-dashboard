import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultAlerts from "./DefaultAlerts";
import AlertsBorderless from "./AlertsBorderless";
import AlertsDismissing from "./AlertsDismissing";
import AlertsLinkColor from "./AlertsLinkColor";
import AlertLive from "./AlertLive";
import AlertsOutline from "./AlertsOutline";
import AlertsLeftBorder from "./AlertsLeftBorder";
import AlertsLabelIcon from "./AlertsLabelIcon";
import AlertsAdditionalContent from "./AlertsAdditionalContent";
import AlertsTopBorderwithOutline from "./AlertsTopBorderwithOutline";
import AlertsLabelIconArrow from "./AlertsLabelIconArrow";
import AlertsRoundedLabelIcon from "./AlertsRoundedLabelIcon";
import AlertsSolid from "./AlertsSolid";

interface AlertProps {
    variant: string,
    name: string,
    discription: string
}


const UiAlerts = () => {
    document.title = "Alerts | Judia - Admin & Dashboard Template";

    const alert: AlertProps[] = [
        { variant: "primary", name: "Primary", discription: ` <strong> Hi! </strong> A simple <b>Primary alert</b> —check it out!` },
        { variant: "secondary", name: "Secondary", discription: ` <strong> How are you! </strong> A simple <b>secondary alert</b> —check it out!`, },
        { variant: "success", name: "Success", discription: `<strong> Yey! Everything worked! </strong> A simple <b>success alert</b> —check it out!` },
        { variant: "danger", name: "Danger", discription: ` <strong> Something is very wrong! </strong> A simple <b>danger alert</b> —check it out!` },
        { variant: "warning", name: "Warning", discription: ` <strong> Uh oh, something went wrong </strong> A simple <b>warning alert</b> —check it out!` },
        { variant: "info", name: "Info", discription: ` <strong>Don't forget' it !</strong> A simple <b>info alert</b> —check it out!` },
        { variant: "light", name: "Light", discription: `<strong>Mind Your Step!</strong> A simple <b>light alert</b> —check it out!` },
        { variant: "dark", name: "Dark", discription: ` <strong>Did you know?</strong> A simple <b>dark alert</b> —check it out!` },
    ]

    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Alerts" />
                {/* Default Alerts */}
                <DefaultAlerts alert={alert} />
                {/* Borderless Alerts */}
                <AlertsBorderless alert={alert} />
                {/* Dismissing Alerts */}
                <AlertsDismissing />
                {/* Link Color Alerts */}
                <AlertsLinkColor />
                {/* Live Alert Example */}
                <AlertLive />
                {/* Outline Alerts */}
                <AlertsOutline />
                {/* Left Border Alerts */}
                <AlertsLeftBorder />
                {/* Label Icon Alerts */}
                <AlertsLabelIcon />
                {/* Additional Content Alerts */}
                <AlertsAdditionalContent />
                {/* Top Border with Outline Alerts */}
                <AlertsTopBorderwithOutline />
                {/* Label Icon Arrow Alerts */}
                <AlertsLabelIconArrow />
                {/* Rounded Label Icon Alerts */}
                <AlertsRoundedLabelIcon />
                {/* Solid Alerts */}
                <AlertsSolid />
            </Container>
        </React.Fragment >
    )
}

export default UiAlerts;