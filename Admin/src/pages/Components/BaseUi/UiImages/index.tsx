import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import ImageRoundedCircle from "./ImageRoundedCircle";
import ImageSizes from "./ImageSizes";
import AvatarWithContent from "./AvatarWithContent";
import AvatarGroup from "./AvatarGroup";
import FiguresResponsiveImages from "./FiguresResponsiveImages";

const UiImages = () => {
    document.title = "Images | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Images" />
                {/* Image Rounded Circle  & Image Thumbnails */}
                <ImageRoundedCircle />
                {/* Image Sizes */}
                <ImageSizes />
                {/* Avatar With Content */}
                <AvatarWithContent />
                {/* Avatar Group */}
                <AvatarGroup />
                {/* Figures & Responsive Images */}
                <FiguresResponsiveImages />
            </Container>
        </React.Fragment >
    )
}

export default UiImages;