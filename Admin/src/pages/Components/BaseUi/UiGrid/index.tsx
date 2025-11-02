import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import GridOptions from "./GridOptions";
import Verticalalignment from "./Verticalalignment";
import AlignSelf from "./AlignSelf";
import HorizontalAlignment from "./HorizontalAlignment";

const UiGrid = () => {
    document.title = "Grid | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Grid" />
                {/* Grid Options */}
                <GridOptions />
                {/* Vertical alignment (align-items-start) */}
                <Verticalalignment />
                {/* Align Self */}
                <AlignSelf />
                {/* Horizontal Alignment */}
                <HorizontalAlignment />
            </Container>
        </React.Fragment >
    )
}

export default UiGrid;