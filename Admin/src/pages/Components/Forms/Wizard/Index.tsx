import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container } from 'react-bootstrap';
import ProgressNav from './ProgressNav';
import ProgressArrow from './ProgressArrow';
import VericalNav from './VericalNav';

const Wizard = () => {
    document.title = "Wizard | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Forms" title="Wizard" />
                <ProgressNav/>
                <ProgressArrow/>
                <VericalNav/>
                </Container>
        </React.Fragment>
    )
}

export default Wizard