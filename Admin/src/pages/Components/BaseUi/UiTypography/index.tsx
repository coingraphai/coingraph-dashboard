import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import FontDisplay from "./FontDisplay";
import Blockquotes from "./Blockquotes";
import BlockquoteBackground from "./BlockquoteBackground";
import BlockquoteBorder from "./BlockquoteBorder";
import InlineTextElements from "./InlineTextElements";
import UnstyledInline from "./UnstyledInline";
import DescriptionList from "./DescriptionList";
import WrappingandOverflowFont from "./WrappingandOverflowFont";
import WeightLineheight from "./WeightLineheight";
import TextTransformDecoration from "./TextTransformDecoration";
import TruncationVisibility from "./TruncationVisibility";
import Clearfix from "./Clearfix";

const UiTypography = () => {
    document.title = "Typography | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Typography" />
                {/* Font Family & Headings & Display Headings */}
                <FontDisplay />
                {/* Blockquotes */}
                <Blockquotes />
                {/* Blockquote Background Color */}
                <BlockquoteBackground />
                {/* Blockquote Border Color */}
                <BlockquoteBorder />
                {/* Inline Text Elements */}
                <InlineTextElements />
                {/* Unstyled List &  Inline List */}
                <UnstyledInline />
                {/* Description List Alignment */}
                <DescriptionList />
                {/* Text Wrapping and Overflow & Word Break &  Font size */}
                <WrappingandOverflowFont />
                {/* Font weight and italics & Line height */}
                <WeightLineheight />
                {/* Text Transform & Text Decoration */}
                <TextTransformDecoration />
                {/* Text Truncation & Visibility */}
                <TruncationVisibility />
                {/* Clearfix */}
                <Clearfix />
            </Container>
        </React.Fragment >
    )
}

export default UiTypography;