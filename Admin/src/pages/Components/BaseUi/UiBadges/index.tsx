import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultBadges from "./DefaultBadges";
import BadgesOutline from "./BadgesOutline";
import BadgesButtonPosition from "./BadgesButtonPosition";


const UiBadges = () => {
    document.title = "Badges | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Badges" />
                {/* Default Badges */}
                <DefaultBadges />
                {/* Outline Badges */}
                <BadgesOutline />
                {/* Button Position Badges */}
                <BadgesButtonPosition />
            </Container>
        </React.Fragment >
    )
}

export default UiBadges;