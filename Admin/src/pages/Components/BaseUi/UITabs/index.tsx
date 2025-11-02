import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultJustifyTabs from "./DefaultJustifyTabs";
import PillTabJustify from "./PillTabJustify";
import VerticalCardTab from "./VerticalCardTab";
import ArrowNavtabs from "./ArrowNavtabs";
import HeaderJustifyTabs from "./HeaderJustifyTabs";
import BottomCardNavTabs from "./BottomCardNavTabs";
import CustomHoverTabs from "./CustomHoverTabs";
import CustomVerticalTabs from "./CustomVerticalTabs";
import AnimationNav from "./AnimationNav";
import NavwithBadge from "./NavwithBadge";
import BorderTopNav from "./BorderTopNav";
import OutlineBorderNav from "./OutlineBorderNav";
import ColoredNav from "./ColoredNav";

const UiTabs = () => {
    document.title = "Tabs | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Tabs" />
                {/* Default Tabs &  Justify Tabs */}
                <DefaultJustifyTabs />
                {/* Pills Tabs &  Pills Justified Tabs */}
                <PillTabJustify />
                {/* Vertical Nav Tabs & Custom Tabs Bordered */}
                <VerticalCardTab />
                {/* Arrow Nav tabs &  Header Justify Tabs */}
                <ArrowNavtabs />
                {/* Header Justify Tabs */}
                <HeaderJustifyTabs />
                {/* Bottom Card Nav Tabs */}
                <BottomCardNavTabs />
                {/* Custom Hover Tabs */}
                <CustomHoverTabs />
                {/* Custom Vertical Tabs */}
                <CustomVerticalTabs />
                {/* Animation Nav */}
                <AnimationNav />
                {/* Nav with Badge */}
                <NavwithBadge />
                {/* Border Top Nav */}
                <BorderTopNav />
                {/* Outline Border Nav */}
                <OutlineBorderNav />
                {/* Colored Nav */}
                <ColoredNav />
            </Container>
        </React.Fragment >
    )
}

export default UiTabs;