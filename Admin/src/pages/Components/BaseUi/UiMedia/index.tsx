import React from "react";
import { Container, Row } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import Examples from "./Examples";
import NestingExamples from "./Nesting";
import MediaAlignment from "./Alignment";

const UiMedia = () => {
    document.title = "Media Object | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Media Object" />
                {/* Examples */}
                <Row>
                    <Examples />
                    <NestingExamples />
                    <MediaAlignment />
                </Row>
            </Container>
        </React.Fragment >
    )
}

export default UiMedia;