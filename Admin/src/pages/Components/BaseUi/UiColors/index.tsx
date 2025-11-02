import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import BackgroundColorOption from "./BackgroundColorOption";
import TextColorsOptions from "./TextColorsOptions";
import BorderColorsOption from "./BorderColorsOption";

const UiColors = () => {
    document.title = "Colors | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Colors" />
                {/* Background Colors Options */}
                <BackgroundColorOption />
                {/* Text Colors Options */}
                <TextColorsOptions />
                {/* Border Colors Options */}
                <BorderColorsOption />
            </Container>
        </React.Fragment >
    )
}

export default UiColors;