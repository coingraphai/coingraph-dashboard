import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import RightSide from './RightSide'
import TableCoin from './TableCoin'
import TradingViewWidget from './Chart'

const Coinoverview = () => {
    document.title = "Coin Overview | Judia - Admin & Dashboard Template"

    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb title='Coin Overview' pageTitle='Crypto' iscustombreadcrumb={true} isCustomizer={true} />

                <Row>
                    {/* Chart */}
                    <Col lg={9}>
                        <TradingViewWidget />
                        <TableCoin />
                    </Col>
                    {/* Side */}
                    <Col lg={3}>
                        <RightSide />
                    </Col>
                </Row>

            </Container>

        </React.Fragment>
    )
}

export default Coinoverview