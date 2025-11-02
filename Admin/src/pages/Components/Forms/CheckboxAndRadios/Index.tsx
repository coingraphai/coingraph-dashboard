import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container } from 'react-bootstrap';
import Checkboxs from './Checkboxs';
import CustomCheckbox from './CustomCheckbox';
import Radios from './Radios';
import CustomRadio from './CustomRadio';
import Switches from './Switches';
import SwitchesColor from './SwitchesColor';
import InlineCheckboxRadios from './InlineCheckboxRadios';
import WithoutLabels from './WithoutLabels';
import RadioToggleButtons from './RadioToggleButtons';

const CheckBoxAndRadios = () => {
    document.title = "Checkbox & Radios | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Forms" title="Checkbox & Radios" />
                <Checkboxs />
                <CustomCheckbox />
                <Radios/>
                <CustomRadio/>
                <Switches/>
                <SwitchesColor/>
                <InlineCheckboxRadios/>
                <WithoutLabels/>
                <RadioToggleButtons/>
            </Container>
        </React.Fragment>
    )
}

export default CheckBoxAndRadios