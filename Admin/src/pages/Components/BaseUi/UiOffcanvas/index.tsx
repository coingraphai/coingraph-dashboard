import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import Default from "./Default";
import Placement from "./Placement";
import Backdrop from "./Backdrop";


const UiOffcanvas = () => {
    document.title = "Offcanvas | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Offcanvas" />
                {/* Default Offcanvas */}
                <Default />
                {/* Placement Offcanvas */}
                <Placement />
                {/* Backdrop Offcanvas */}
                <Backdrop />
            </Container>
        </React.Fragment >
    )
}

export default UiOffcanvas;