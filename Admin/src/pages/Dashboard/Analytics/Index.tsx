import React from 'react'
import Widgets from './Widgets'
import { Container, Row } from 'react-bootstrap'
import BreadCrumb from 'Common/BreadCrumb'
import PerformanceOverview from './PerformanceOverview'
import WeeklyVisitors from './WeeklyVisitors'
import SessionsbyCountry from './SessionsbyCountry'
import TrafficChannel from './TrafficChannel'
import SalesFunnel from './SalesFunnel'
import TopCountry from './TopCountry'
import SalesReport from './SalesReport'

const Analytics = () => {
  document.title = "Analytics | Judia - Admin & Dashboard Template"
  return (
    <React.Fragment>

      <Container fluid>

        <BreadCrumb iscustombreadcrumb={true} title='Analytics' pageTitle='Dashboards' isCustomizer={true} />

        <Row>
          <Widgets />
        </Row>
        <Row>
          <PerformanceOverview />
          <WeeklyVisitors />
        </Row>
        <Row>
          <SessionsbyCountry />
          <TrafficChannel />
          <SalesFunnel />
        </Row>
        <Row>
          <TopCountry />
          <SalesReport />
        </Row>
      </Container>
    </React.Fragment>
  )
}

export default Analytics