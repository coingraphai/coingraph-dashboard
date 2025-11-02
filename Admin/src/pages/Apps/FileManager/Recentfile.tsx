import { recentfilewidget } from 'Common/data'
import React, { useState } from 'react'
import { Button, Card, Col, Row, Tab, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Filetabel from './Filetabel'

interface recentfilewidgetType {
    id: number;
    type: string;
    name: string;
    size: string;
    icon: string;
    color: string;
}

const Recentfile = () => {

    const [showCard, setShowCard] = useState<boolean>(true);

    const handleCloseClick = () => {
        setShowCard(false);
    };

    return (
        <React.Fragment>
            <Tab.Pane eventKey="recentFile">
                <Row>

                    {/* main */}
                    <Col xl>
                        <div className="d-flex align-items-center mb-3">
                            <h5 className="flex-grow-1 mb-0">Added Recently</h5>
                            <div className="flex-shrink-0">
                                <Link to="#!" className="btn btn-primary icon-link btn-sm">View All <i className="bi bi-arrow-right"></i></Link>
                            </div>
                        </div>
                        {/* widget */}
                        <Row>
                            {
                                (recentfilewidget || []).map((item: recentfilewidgetType, idx: number) => (
                                    <Col lg={3} sm={6} key={idx}>
                                        <Card>
                                            <Card.Body className="d-flex align-items-center gap-2">
                                                <div className="avatar-sm">
                                                    <div className={`avatar-title bg-${item.color}-subtle text-${item.color} fs-3xl rounded`}>
                                                        <i className={item.icon}></i>
                                                    </div>
                                                </div>
                                                <div className="flex-grow-1">
                                                    <a href="#!" className="stretched-link">
                                                        <h5 className="fs-lg">{item.name}</h5>
                                                    </a>
                                                    <p className="text-muted mb-0">{item.size}</p>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                ))
                            }
                        </Row>

                        {/* table */}

                        <Filetabel pageSize={7} props='Recent'  />
                    </Col>


                    {/* side */}

                    {showCard && (
                        <Col xl={3}>
                            <Card>
                                <Card.Header>
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="flex-grow-1">
                                            <h5 className="card-title mb-0">File Preview</h5>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <Button variant="subtle-danger" size="sm" className="close-btn-overview" onClick={handleCloseClick}>
                                                <i className="ri-close-fill align-bottom"></i>
                                            </Button>
                                        </div>
                                    </div>
                                </Card.Header>
                                <Card.Body>
                                    <div className="p-2 bg-info-subtle fs-1 text-info text-center py-5 rounded">
                                        <i className="bi bi-folder"></i>
                                    </div>
                                    <div className="table-responsive mt-3">
                                        <Table className="table-borderless table-nowrap table-sm">
                                            <tbody>
                                                <tr>
                                                    <th scope="row" style={{ width: '35%' }}>File Name :</th>
                                                    <td className="file-name">Figma design system tutorial</td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">File Type :</th>
                                                    <td className="file-type">Media</td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">Size :</th>
                                                    <td className="file-size">1.3 MB</td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">Created :</th>
                                                    <td className="create-date">24 May, 2023</td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">Path :</th>
                                                    <td className="file-path">
                                                        <div className="user-select-all text-truncate">*:\projects\src\assets\images</div>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </Table>
                                    </div>
                                    <div>
                                        <h5 className="fs-xs text-uppercase text-muted mb-2">Share Information:</h5>
                                        <div className="table-responsive">
                                            <Table className="table-borderless table-nowrap table-sm">
                                                <tbody>
                                                    <tr>
                                                        <th scope="row" style={{ width: '35%' }}>Share Name :</th>
                                                        <td className="share-name">\\*\Projects</td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">Share Path :</th>
                                                        <td className="share-path">Judia:\Documents\</td>
                                                    </tr>
                                                </tbody>
                                            </Table>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    )}
                </Row>

            </Tab.Pane>
        </React.Fragment>
    )
}

export default Recentfile