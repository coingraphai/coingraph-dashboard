
import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container } from 'react-bootstrap';
import DefaultSelect from './DefaultSelect';
import MenuSize from './MenuSize';
import SelectSize from './SelectSize';
import Choices from './Choices';


const FormSelects = () => {
    document.title = "Form Select | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Forms" title="Form Select" />
                <DefaultSelect/>
                <MenuSize/>
                <SelectSize/>
                <Choices/>
            </Container>
        </React.Fragment>
    )
}

export default FormSelects