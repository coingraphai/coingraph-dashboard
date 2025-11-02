import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container} from 'react-bootstrap';
import FormGrid from './FormGrid';
import FormGutter from './FormGutter';
import VerticalHorizontal from './VerticalHorizontal';
import HorizontalLabelSizing from './HorizontalLabelSizing';
import ColumnSizing from './ColumnSizing';
import AutoSizing from './AutoSizing';
import InlineForms from './InlineForms';
import FloatingLabels from './FloatingLabels';

const FileLayout = () => {
    document.title = "Form Layout | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Forms" title="Form Layout" />
                <FormGrid/>
                <FormGutter/>
                <VerticalHorizontal/>
                <HorizontalLabelSizing/>
                <ColumnSizing/>
                <AutoSizing/>
                <InlineForms/>
                <FloatingLabels/>
            </Container>
        </React.Fragment>
    )
}

export default FileLayout