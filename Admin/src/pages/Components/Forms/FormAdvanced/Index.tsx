import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container } from 'react-bootstrap';
import CustomCountry from './CustomCountry';
import FormInputSpin from './FormInputSpin';
import AutoComplete from './AutoComplete';

const FormAdvanced = () => {
    document.title = "Form Advanced | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Forms" title="Form Advanced" />
                <CustomCountry/>
                <FormInputSpin/>
                <AutoComplete/>
            </Container>
        </React.Fragment>
    )
}

export default FormAdvanced