import React, { useState } from 'react'
import { Button, Card, Col, Dropdown, Row, Tab } from 'react-bootstrap'
import Filetabel from './Filetabel'
import { cloudData, listData } from 'Common/data'
import { Link } from 'react-router-dom'
import SimpleBar from 'simplebar-react'
import FileDonut from './filechart'

import fileManagerImg from "assets/images/file-manager.png"
interface folderDataType {
    title: string;
    icon: string;
    color: string;
}
interface cloudDataType {
    title: string;
    imageSrc: string;
    storage: string;
    color: string;
}
interface listDataType {
    title: string;
    size: string;
}

const MyStorage = ({ folderState }: any) => {

    const [showCard, setShowCard] = useState<boolean>(true);

    const handleCloseClick = () => {
        setShowCard(false);
    }

    return (
        <React.Fragment>
            <Tab.Pane eventKey="myStorage">

                <Row className="align-items-start">

                    {/* main */}

                    <Col lg>
                        <div className="d-flex align-items-center mb-3">
                            <h5 className="flex-grow-1 mb-0">My Cloud</h5>
                            <Link to="#!" className="text-decoration-underline flex-shrink-0">Upgrade Plan <i className="bi bi-arrow-right"></i></Link>
                        </div>

                        {/* Cloud */}
                        <Row>
                            {(cloudData || []).map((cloud: cloudDataType, index: any) => (
                                <Col key={index} lg={4} sm={6}>
                                    <Card>
                                        <Card.Body>
                                            <div className="d-flex justify-content-between mb-4">
                                                <div className="avatar-sm">
                                                    <div className={`avatar-title bg-${cloud.color}-subtle rounded`}>
                                                        <img src={cloud.imageSrc} alt="" className="avatar-xs" />
                                                    </div>
                                                </div>
                                                <div className="flex-shrink-0 dropdown">
                                                    <Dropdown>
                                                        <Dropdown.Toggle as="a" id={`dropdown-${index}`} className='arrow-none text-reset d-inline-block'>
                                                            <i className="bi bi-three-dots-vertical"></i>
                                                        </Dropdown.Toggle>
                                                        <Dropdown.Menu align="end">
                                                            <Dropdown.Item href="#">
                                                                <i className="ph ph-folder-open me-1 align-middle"></i>{' '}
                                                                Open Folder
                                                            </Dropdown.Item>
                                                            <Dropdown.Item href="#">
                                                                <i className="ph ph-download-simple me-1 align-middle"></i>{' '}
                                                                Import
                                                            </Dropdown.Item>
                                                            <Dropdown.Item href="#">
                                                                <i className="ph ph-export me-1 align-middle"></i>{' '}
                                                                Export
                                                            </Dropdown.Item>
                                                        </Dropdown.Menu>
                                                    </Dropdown>
                                                </div>
                                            </div>
                                            <h5 className="fs-lg">
                                                <a href="#!" className="text-reset">
                                                    {cloud.title}
                                                </a>
                                            </h5>
                                            <p className="text-muted mb-0">{cloud.storage}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>

                        {/* Folder */}

                        <h5 className="mb-3">Folders</h5>

                        <Row>
                            {(folderState || []).map((card: folderDataType, index: any) => (
                                <Col key={index} lg={3} sm={6}>
                                    <div className="card p-2 text-center card-animate ">
                                        <div className={`card-body py-4 rounded-1 bg-${card.color}-subtle`}>
                                            <div className="avatar-md mx-auto my-3">
                                                <div className={`avatar-title bg-${card.color} bg-opacity-10 text-${card.color} fs-3 rounded-circle`}>
                                                    <i className={card.icon}></i>
                                                </div>
                                            </div>
                                        </div>
                                        <a href="#!" className="stretched-link">
                                            <h5 className="fs-md mb-2 pt-3">{card.title}</h5>
                                        </a>
                                    </div>
                                </Col>
                            ))}
                        </Row>

                        {/* Table */}

                        <Filetabel pageSize={10} props='All' />

                    </Col>

                    {/* Storage */}

                    {showCard && (
                        <Col lg={3} >
                            <Card className="h-100">
                                <SimpleBar className="h-100">
                                    <Card.Header className="d-flex gap-2 align-items-center">
                                        <div></div>
                                        <h6 className="card-title flex-grow-1 mb-0">Storage Details</h6>
                                        <div className="flex-shrink-0">
                                            <Button type="button" className="btn-sm btn-icon btn-subtle-danger close-btn-overview" onClick={handleCloseClick}>
                                                <i className="ri-close-fill align-bottom"></i>
                                            </Button>
                                        </div>
                                    </Card.Header>

                                    <Card.Body>
                                        {/* chart */}

                                        <FileDonut id="simple_dount_chart" dataColors='["--tb-danger", "--tb-primary", "--tb-secondary", "--tb-warning", "--tb-success"]' />


                                        <div className="mt-4 mb-3">
                                            <h6 className="card-title mb-0">Pined Items</h6>
                                        </div>
                                        <ul className="vstack gap-2 list-unstyled mb-3">
                                            {(listData || []).map((item: listDataType, index: number) => (
                                                <li key={index}>
                                                    <a href="#!" className="d-block p-2 bg-light bg-opacity-50 rounded">
                                                        <div className="d-flex align-items-center gap-2">
                                                            <div className="avatar-xs flex-shrink-0 rounded">
                                                                <div className="avatar-title bg-body-secondary text-body">
                                                                    <i className="bi bi-pin"></i>
                                                                </div>
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                <h6 className="mb-0">{item.title}</h6>
                                                            </div>
                                                            <div className="flex-shrink-0 text-muted">{item.size}</div>
                                                        </div>
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>

                                        <Card className="border mb-0 text-center">
                                            <Card.Body>
                                                <div className="p-5">
                                                    <img src={fileManagerImg} alt="" className="img-fluid" />
                                                </div>
                                                <h5 className="fs-lg">Upgrade Account</h5>
                                                <p className="text-muted">Invite 2 friends and get 5 GB extra space.</p>
                                                <Link to="pages-pricing.html" className="stretched-link text-decoration-underline">
                                                    Upgrade Plan <i className="bi bi-arrow-right align-baseline ms-1"></i>
                                                </Link>
                                            </Card.Body>
                                        </Card>

                                    </Card.Body>

                                </SimpleBar>
                            </Card>
                        </Col>
                    )}


                </Row>

            </Tab.Pane>


        </React.Fragment>
    )
}

export default MyStorage