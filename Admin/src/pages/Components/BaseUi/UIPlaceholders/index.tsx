import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultPlaceholders from "./DefaultPlaceholders";
import WidthSizingPlaceholder from "./WidthSizingPlaceholder";
import ColorPlaceholder from "./ColorPlaceholder";

const UiPlaceholders = () => {
    document.title = "Placeholders | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Placeholders" />
                {/* Default Placeholder */}
                <DefaultPlaceholders />
                {/* Width & Sizing */}
                <WidthSizingPlaceholder />
                {/* Color */}
                <ColorPlaceholder />
            </Container>
        </React.Fragment >
    )
}

export default UiPlaceholders;