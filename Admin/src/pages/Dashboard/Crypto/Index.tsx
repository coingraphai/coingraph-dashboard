import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container, Row } from 'react-bootstrap';
import Widgets from './Widgets';
import StockMarket from './StockMarket';
import ForexCrossRates from './ForexCrossRates';
import MarketCapitalization from './MarketCapitalization';
import MyCurrency from './MyCurrency';


const Crypto = () => {
    document.title = "Crypto | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} title='Crypto' pageTitle='Dashboards' isCustomizer={true} />
                <Row>
                    <Widgets />

                    <StockMarket />
                    <ForexCrossRates />

                    <MarketCapitalization />
                    <MyCurrency />
                </Row>
            </Container>
        </React.Fragment>
    );
}

export default Crypto