import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container } from 'react-bootstrap';
import DatePicker from './DatePicker';
import TimePicker from './TimePicker';

const FlatPickr = () => {
    document.title = "Pickers | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Forms" title="Pickers" />
                <DatePicker/>
                <TimePicker/>
            </Container>
        </React.Fragment>
    )
}

export default FlatPickr
