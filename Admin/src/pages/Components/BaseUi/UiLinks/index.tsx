import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import LinkColorsUtilities from "./Linkcolors";
import LinkOpacityHover from "./LinkOpacityHover";
import ColorOpacityOffset from "./ColorOpacityOffset";
import IconLink from "./IconLink";

const UiLinks = () => {
    document.title = "Colored Links | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Colored Links" />
                {/* Link colors & Link utilities */}
                <LinkColorsUtilities />
                {/* Link Opacity & Opacity Hover */}
                <LinkOpacityHover />
                {/* Underline color & opacity & offset */}
                <ColorOpacityOffset />
                {/* Icon link */}
                <IconLink />
            </Container>
        </React.Fragment >
    )
}

export default UiLinks;