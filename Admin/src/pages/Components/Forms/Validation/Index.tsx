import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container } from 'react-bootstrap';
import BrowserDefault from './BrowserDefault';
import CustomStyles from './CustomStyles';
import SupportedElements from './SupportedElements';
import Tooltips from './TooltipValidation';

const Validations = () => {
    document.title = "Forms Validation | Judia - Admin & Dashboard Template";

    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Forms" title="Forms Validation" />
                <BrowserDefault/>
                <CustomStyles/>
                <SupportedElements/>
                <Tooltips/>
            </Container>
        </React.Fragment>
    )
}

export default Validations