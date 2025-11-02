import { ecommerceWidgets } from 'Common/data'
import { WidgetChart } from 'pages/Dashboard/Ecommerce/Charts'
import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import CountUp from 'react-countup'

const Tilebox1 = () => {
    return (
        <React.Fragment>
            <Row>
                {(ecommerceWidgets || []).map((item: any, key: number) => (
                    <Col lg={3} sm={6} key={key}>
                        <Card>
                            <Card.Body>
                                <h6 className={`text-${item.color} fs-xs float-end mb-0`}>
                                    <i className={`ph ph-${item.icon} fs-sm align-middle me-1`}></i> {item.number}
                                </h6>
                                <div>
                                    <p className="text-uppercase fw-medium text-muted text-truncate fs-sm">{item.title}</p>
                                    <h4 className="fw-semibold mb-3">{item.dollar}
                                        {
                                            item.price
                                                ?
                                                <CountUp className="counter-value" decimal='.' decimals={2} start={0} end={item.price}></CountUp>
                                                :
                                                ''
                                        }

                                        {item.m}</h4>
                                    <WidgetChart
                                        options={item.options}
                                        dataColors={item.dataColor}
                                        series={item.series}
                                        type={item.options.chart.type}
                                        height={item.options.chart.height}
                                    />
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </React.Fragment>
    )
}

export default Tilebox1