import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultButtons from "./DefaultButtons";
import ButtonsRounded from "./ButtonsRounded";
import ButtonsSubtle from "./ButtonsSubtle";
import ButtonsGradient from "./ButtonsGradient";
import ButtonsLoadMore from "./ButtonsLoadMore";
import ButtonsCustomToggle from "./ButtonsCustomToggle";
import Baseclass from "./Baseclass";
import ButtonsSizes from "./ButtonsSizes";
import ButtonsToggleStatus from "./ButtonsToggleStatus";
import ButtonsCheckboxRadio from "./ButtonsCheckbox&Radio";
import ButtonsToolbar from "./ButtonsToolbar";
import VerticalVariation from "./VerticalVariation";
import FocusRingUtilities from "./FocusRingUtilities";

const UiButtons = () => {
    document.title = "Buttons | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Buttons" />
                {/* Default Buttons */}
                <DefaultButtons />
                {/* Rounded Buttons */}
                <ButtonsRounded />
                {/* Subtle Buttons */}
                <ButtonsSubtle />
                {/* Gradient Buttons */}
                <ButtonsGradient />
                {/* Load More Buttons */}
                <ButtonsLoadMore />
                {/* Custom Toggle Buttons */}
                <ButtonsCustomToggle />
                {/* Base class  =======*/}
                <Baseclass />
                {/* Buttons Sizes */}
                <ButtonsSizes />
                {/* Buttons Toggle Status */}
                <ButtonsToggleStatus />
                {/* Checkbox & Radio Buttons */}
                <ButtonsCheckboxRadio />
                {/* Buttons Toolbar */}
                <ButtonsToolbar />
                {/* Vertical Variation */}
                <VerticalVariation />
                {/* Focus Ring Utilities */}
                <FocusRingUtilities />
            </Container>
        </React.Fragment >
    )
}

export default UiButtons;