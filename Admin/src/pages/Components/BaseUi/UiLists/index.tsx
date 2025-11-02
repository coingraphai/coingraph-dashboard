import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultActiveDisabled from "./ListDefaultActiveDisabled";
import LinkButtonFlush from "./ListLinkButtonFlush";
import HorizontalLists from "./ListHorizontalLists";
import ContextualLinkColored from "./ListContextualLinkColored";
import CustomContent from "./ListCustomContent";
import BadgesCheckboxRadio from "./ListBadgesCheckboxRadio";
import IconNumberContent from "./ListIconNumberContent";

const UiLists = () => {
    document.title = "Lists | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Lists" />
                {/* Default List  & Active Item & Disabled Items*/}
                <DefaultActiveDisabled />
                {/* List with Link & List with Button & Flush List */}
                <LinkButtonFlush />
                {/* Horizontal List */}
                <HorizontalLists />
                {/* Contextual Classes &  Classes with Link */}
                <ContextualLinkColored />
                {/* Custom Content */}
                <CustomContent />
                {/* List with Badges & Checkboxes & Radios */}
                <BadgesCheckboxRadio />
                {/* List with Icon & Numbered & Custom Content Lists */}
                <IconNumberContent />
            </Container>
        </React.Fragment >
    )
}

export default UiLists;