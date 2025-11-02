import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import ScrollspyNavbar from "./ScrollspyNavbar";
import Scrollspynestednav from "./Scrollspynestednav";
import ScrollspyListGroup from "./ScrollspyListGroup";

const UiScrollSpy = () => {
    document.title = "ScrollSpy | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="ScrollSpy" />
                {/* Scrollspy in Navbar */}
                <ScrollspyNavbar />
                {/* Scrollspy with nested nav */}
                <Scrollspynestednav />
                {/* Scrollspy with list-group */}
                <ScrollspyListGroup />
            </Container>
        </React.Fragment >
    )
}

export default UiScrollSpy;