import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Container, Row } from 'react-bootstrap'
import Widgets from './Widgets'
import PlaneAndPricing from './PlaneAndPricing'
import OurPlan from './OurPlan'
import PriceAndPlan from './PriceAndPlan'

const Pricing = () => {
    document.title = "Pricing | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} title='Pricing' pageTitle='Pages' isCustomizer={true} />
                <Row>
                    <Widgets />

                    <PlaneAndPricing />

                    <OurPlan />

                    <PriceAndPlan/>
                </Row>
            </Container>
        </React.Fragment>
    )
}

export default Pricing