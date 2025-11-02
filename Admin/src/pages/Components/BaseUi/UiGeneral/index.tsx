import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import Popovers from "./Popovers";
import Tooltips from "./Tooltips";
import TooltipsCustomColors from "./TooltipsCustomColors";
import Breadcrumbs from "./Breadcrumb";
import Paginations from "./Paginations";
import Spinners from "./Spinners";
import SizeButtonSpinner from "./SizeButtonSpinner";


const UiGeneral = () => {
    document.title = "General | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="General" />
                {/* Popovers */}
                <Popovers />
                {/* Tooltips */}
                <Tooltips />
                {/* Tooltips Custom Colors ======== */}
                <TooltipsCustomColors />
                {/* Breadcrumb */}
                <Breadcrumbs />
                {/* Pagination */}
                <Paginations />
                {/* Spinners */}
                <Spinners />
                {/* Spinners Size */}
                <SizeButtonSpinner />
            </Container>
        </React.Fragment >
    )
}

export default UiGeneral;