import BreadCrumb from 'Common/BreadCrumb'
import { listinvoicewidget } from 'Common/data';
import React, { useState } from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import CountUp from 'react-countup';
import InvoiceTable from './InvoiceTable';

const Invoicelist = () => {

    document.title = "Invoice List | Judia - Admin & Dashboard Template";

    // modal

    const [isShow, setIsShow] = useState<boolean>(false)

    const hideInvoiceModal = () => {
        setIsShow(!isShow);
    };

    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb isInvoiceList={true} iscustombreadcrumb={true} isAppOne={true} title='Invoice List' pageTitle='Invoice' hideInvoiceModal={hideInvoiceModal} />

                {/* widget */}
                <Row>
                    <Col xl={12}>
                        <Card>
                            <Row className="g-0 g-sm-4">
                                {listinvoicewidget.map((item: any, index: any) => (
                                    <Col lg={3} sm={6} key={index} className={item.class}>
                                        <Card.Body>
                                            <div className="d-flex align-items-center gap-2 mb-4">
                                                <div className="avatar-xs flex-shrink-0">
                                                    <div className={`avatar-title bg-${item.color}-subtle text-${item.color} rounded-circle`}>
                                                        <i className={`bi ${item.icon}`}></i>
                                                    </div>
                                                </div>
                                                <div className="flex-grow-1">
                                                    <p className="text-muted mb-0">{item.title}</p>
                                                </div>
                                            </div>
                                            <h3 className="mb-0">
                                                <CountUp className="counter-value" start={0} end={item.value}></CountUp>
                                                <small className={`fs-xs fw-normal ms-2 text-${item.percolor}`}>
                                                    <i className={`bi bi-arrow-${item.arrow} align-baseline`}></i> {item.percentage}%
                                                </small>
                                            </h3>
                                        </Card.Body>
                                    </Col>
                                ))}
                            </Row>
                        </Card>
                    </Col>
                </Row>

                {/* table */}

                <InvoiceTable isShow={isShow} hideInvoiceModal={hideInvoiceModal}  />

            </Container>
        </React.Fragment>
    )
}

export default Invoicelist