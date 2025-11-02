import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import DefaultContent from "./DefaultAccordion";
import AccordionFlush from "./AccordionFlush";
import AccordionIcons from "./AccordionswithIcons";
import AccordionswithoutIcon from "./AccordionswithoutIcons";
import AccordionswithPlusIcons from "./AccordionswithPlusIcon";
import AccordionsBorderes from "./AccordionsBordered";
import AccordionsNesting from "./AccordionsNesting";
import AccordionsFillColores from "./AccordionsFillColored";
import SimpleCollapseTab from "./SimpleCollapseTab";
import HorizontalCollapseTab from "./HorizontalCollapse";
import CollapsewithIcon from "./CollapsewithIcon";
import InlineBlockElementCollapse from "./Inline&ElementCollapse";
import MultipleTargetsCollapse from "./MultipleTargetsCollapse";

const UiAccordions = () => {

    document.title = "Accordions | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Accordions" />
                {/* Default Accordion */}
                <DefaultContent />
                {/* Accordion Flush */}
                <AccordionFlush />
                {/* Accordions with Icons */}
                <AccordionIcons />
                {/* Accordions without Icons */}
                <AccordionswithoutIcon />
                {/* Accordions with Plus Icon */}
                <AccordionswithPlusIcons />
                {/* lest icone and borderd */}
                <AccordionsBorderes />
                {/* Nesting Accordions */}
                <AccordionsNesting />
                {/* Accordions Fill Colored */}
                <AccordionsFillColores />
                {/* Collapse Example */}
                <SimpleCollapseTab />
                {/* Horizontal Collapse */}
                <HorizontalCollapseTab />
                {/* Collapse with Icon */}
                <CollapsewithIcon />
                {/* Inline & Block Element Collapse */}
                <InlineBlockElementCollapse />
                {/* Multiple Targets Collapse */}
                <MultipleTargetsCollapse />
            </Container>
        </React.Fragment >
    )
}

export default UiAccordions;