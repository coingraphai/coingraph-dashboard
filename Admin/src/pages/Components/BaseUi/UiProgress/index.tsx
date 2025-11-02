import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultBgcolor from "./DefaultBgcolor";
import LabelBars from "./LabelBars";
import HeightStriped from "./HeightStriped";
import GradientAnimated from "./GradientAnimated";
import CustomProgress from "./CustomProgress";
import ContentStep from "./ContentStep";

const UiProgress = () => {
    document.title = "Progress | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Progress" />
                {/* Default Progress */}
                <DefaultBgcolor />
                {/* Progress with Label & Multiple Bars */}
                <LabelBars />
                {/* Height  & Striped Progress & Animated Striped Progress*/}
                <HeightStriped />
                {/* Gradient Progress  & Animated Progress */}
                <GradientAnimated />
                {/* Custom Progress &  Custom Progress with Label ===*/}
                <CustomProgress />
                {/* Content Progress */}
                <ContentStep />
            </Container>
        </React.Fragment >
    )
}

export default UiProgress;