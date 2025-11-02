import React from 'react';

import BreadCrumb from 'Common/BreadCrumb';

import { Container, Row } from 'react-bootstrap';
import Widgets from './Widgets';
import Revenue from './Revenue';
import SalesbyCountry from './SalesbyCountry';
import StockProduct from './StockProduct';
import RecentActivity from './RecentActivity';
import OnlineStore from './OnlineStore';
import Conversions from './Conversions';
import LatestOrder from './LatestOrder';

const Ecommerce = () => {

  document.title = "Dashboard | Judia - Admin & Dashboard Template"
  return (
    <React.Fragment>

      <Container fluid>

        <BreadCrumb isDetailbreadcrumb={true} isCustomizer={true} />


        <Widgets />

        <Revenue />
        <LatestOrder />

        <Row>
          <SalesbyCountry />
          <StockProduct />
        </Row>
        <Row>
          <RecentActivity />
          <OnlineStore />
          <Conversions />
        </Row>
      </Container>
    </React.Fragment>
  )
}

export default Ecommerce