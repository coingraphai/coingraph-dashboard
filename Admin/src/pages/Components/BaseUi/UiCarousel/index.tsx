import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import SlidesWithControls from "./SlidesWithControls";
import IndicatorsCaptions from "./IndicatorsCaptions";
import CrossfadeInterval from "./CrossfadeInterval";
import DisableTouchSwiping from "./DisableTouchSwiping";

const UiCarouse = () => {
    document.title = "Carousel | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Carousel" />
                {/* Slides Only & With Controls */}
                <SlidesWithControls />
                {/* with Indicators & with Captions */}
                <IndicatorsCaptions />
                {/* Crossfade Animation  & Individual carousel-item Interval*/}
                <CrossfadeInterval />
                {/* Disable Touch Swiping & Dark Variant */}
                <DisableTouchSwiping />
            </Container>
        </React.Fragment >
    )
}

export default UiCarouse;