
import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultCard from "./DefaultCard";
import UsingGridCard from "./UsingGridCard";
import CardTextAlignment from "./TextAlignCard";
import CardHeaderandFooter from "./CardHeaderandFooter";
import CardImageCapsOverlays from "./CardImageCapsOverlays";
import HorizontalCard from "./HorizontalCard";
import CardBackgroundColor from "./CardBackgroundColor";
import BorderColorCard from "./CardBorderColor";
import CardGridGroups from "./CardGridGroups";
import GroupCard from "./GroupCard";
import StrachedLink from "./StrachedLink";
import CardsMasonry from "./CardsMasonry";

const UiCards = () => {
    document.title = "Cards | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Cards" />
                {/* DefaultCard */}
                <DefaultCard />
                {/* Using Grid Markup */}
                <UsingGridCard />
                {/* Card Text Alignment */}
                <CardTextAlignment />
                {/* Card Header and Footer */}
                <CardHeaderandFooter />
                {/* Card Image Caps & Overlays */}
                <CardImageCapsOverlays />
                {/* Horizontal Card */}
                <HorizontalCard />
                {/* Card Background Color */}
                <CardBackgroundColor />
                {/* Card Border Color */}
                <BorderColorCard />
                {/* Card Groups */}
                <GroupCard />
                {/* Grid Card Groups */}
                <CardGridGroups />
                {/* Cards Masonry */}
                <CardsMasonry />
                {/* Stretched Link */}
                <StrachedLink />
            </Container>
        </React.Fragment >
    )
}

export default UiCards;