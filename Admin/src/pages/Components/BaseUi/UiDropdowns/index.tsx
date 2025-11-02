import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DropdownSingleButton from "./DropdownSingleButton";
import DropdownColorVariant from "./DropdownColorVariant";
import SplitButtonDropdown from "./SplitButtonDropdown";
import DropdownSizing from "./DropdownSizing";
import DarkDropdowns from "./DarkDropdowns";
import Alignmentoptions from "./Alignmentoptions";
import DropdownOptions from "./DropdownOptions";
import AutoCloseBehavior from "./AutoCloseBehavior";
import DropdownMenuItemColor from "./DropdownMenuItemColor";
import MenuContent from "./MenuContent";

const UiDropdowns = () => {
    document.title = "Dropdowns | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="dropdowns" />
                {/* Single Button Dropdown */}
                <DropdownSingleButton />
                {/* Dropdown Color Variant */}
                <DropdownColorVariant />
                {/* Split Button Dropdown */}
                <SplitButtonDropdown />
                {/* Dropdown Sizing */}
                <DropdownSizing />
                {/* Dark Dropdowns */}
                <DarkDropdowns />
                {/* Alignment Options */}
                <Alignmentoptions />
                {/* Dropdown Options */}
                <DropdownOptions />
                {/* Auto Close Behavior */}
                <AutoCloseBehavior />
                {/* Dropdown Menu Item Color */}
                <DropdownMenuItemColor />
                {/* Menu Content */}
                <MenuContent />
            </Container>
        </React.Fragment >
    )
}

export default UiDropdowns;