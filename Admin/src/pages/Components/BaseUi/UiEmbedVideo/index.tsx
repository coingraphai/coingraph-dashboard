import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import RatioVideo from "./RatioVideo";


const UiEmbedVideo = () => {
    document.title = "Embed Video | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Embed Video" />
                <RatioVideo />
            </Container>
        </React.Fragment >
    )
}

export default UiEmbedVideo;