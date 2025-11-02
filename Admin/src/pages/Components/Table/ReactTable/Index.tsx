import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap';
import DefaultTable from './DefaultTable';
import HiddenColumns from './HiddenColumns';
import PaginationTable from './PaginationTable';
import SortingTable from './SortingTable';

const ReactTable = () => {
    document.title = "React Tables | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Tables" title="React Tables" />
                <Row>
                        <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h5 className="card-title mb-0">Default Tables</h5>
                            </Card.Header>
                            <Card.Body>
                                <DefaultTable />
                            </Card.Body>
                        </Card>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h5 className="card-title mb-0">Pagination Table</h5>
                            </Card.Header>
                            <Card.Body>
                                <PaginationTable />
                            </Card.Body>
                        </Card>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h5 className="card-title mb-0">Sorting Table</h5>
                            </Card.Header>
                            <Card.Body>
                                <SortingTable />
                            </Card.Body>
                        </Card>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h5 className="card-title mb-0">Hidden Columns</h5>
                            </Card.Header>
                            <Card.Body>
                                <HiddenColumns />
                            </Card.Body>
                        </Card>
                        </Col>
                    </Row>
            </Container>
        </React.Fragment>
    )
}

export default ReactTable