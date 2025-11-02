import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import Borders from "./Borders";
import BorderRadius from "./BorderRadius";
import DisplayProperty from "./DisplayProperty";
import CustomClass from "./CustomClass";
import Stacks from "./Stacks";
import ObjectFit from "./ObjectFit";
import Zindex from "./Z-index";
import SelectionPointer from "./SelectionPointer";
import Overflow from "./Overflow";
import Position from "./Position";
import Shadows from "./Shadows";
import WidthHeight from "./WidthHeight";

const UiUtilities = () => {
    document.title = "Utilities | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Utilities" />
                {/* Borders */}
                <Borders />
                {/* Border Radius */}
                <BorderRadius />
                {/* Display Property */}
                <DisplayProperty />
                {/* Custom Class */}
                <CustomClass />
                {/* Stacks - Vertica & Stacks - Horizontall */}
                <Stacks />
                {/* Object Fit */}
                <ObjectFit />
                {/* Z-index */}
                <Zindex />
                {/* Text Selection &  Pointer Events */}
                <SelectionPointer />
                {/* Overflow */}
                <Overflow />
                {/* Position */}
                <Position />
                {/* Shadows */}
                <Shadows />
                {/* Width &  Height */}
                <WidthHeight />
            </Container>
        </React.Fragment >
    )
}

export default UiUtilities;