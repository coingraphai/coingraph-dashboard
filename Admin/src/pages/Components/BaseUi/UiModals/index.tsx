import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultVertical from "./DefaultVertical";
import GridsStatic from "./GridsStatic";
import ToggleTooltips from "./ToggleTooltips";
import ScrollableVarifying from "./ScrollableVarifying";
import OptionalSizes from "./OptionalSizes";
import ResponsiveModals from "./ResponsiveModals";
import AnimationModals from "./AnimationModals";
import ModalPosition from "./ModalPosition";


const UiModals = () => {
    document.title = "Modals | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Modals" />
                {/* Default Modal  & Vertically Centered Modal */}
                <DefaultVertical />
                {/* Grids in Modals & Static Backdrop Modal */}
                <GridsStatic />
                {/* Toggle Between Modal & Tooltips and Popovers */}
                <ToggleTooltips />
                {/* Scrollable Modal & Varying Modal Content */}
                <ScrollableVarifying />
                {/* Optional Sizes  */}
                <OptionalSizes />
                {/* Fullscreen Responsive Modals */}
                <ResponsiveModals />
                {/* Animation Modals */}
                <AnimationModals />
                {/* Modal Positions */}
                <ModalPosition />
            </Container>
        </React.Fragment >
    )
}

export default UiModals;