import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container} from 'react-bootstrap';
import InputExample from './InputExample';
import InputSizing from './InputSizing';
import FileInput from './FileInput';
import InputGroups from './InputGroup';
import InputGroupSizing from './InputGroupSizing';
import MultipleInput from './MultipleInput';
import ButtonCheckboxRadio from './ButtonCheckboxRadio';
import ButtonWithDropdown from './ButtonWithDropdown';
import CustomForms from './CustomForms';


const BasicElements = () => {
    document.title = "Basic Elements | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Forms" title="Basic Elements" />
                <InputExample/>
                <InputSizing/>
                <FileInput/>
                <InputGroups/>
                <InputGroupSizing/>
                <MultipleInput/>
                <ButtonCheckboxRadio/>
                <ButtonWithDropdown/>
                <CustomForms/>
            </Container>
        </React.Fragment>
    )
}

export default BasicElements