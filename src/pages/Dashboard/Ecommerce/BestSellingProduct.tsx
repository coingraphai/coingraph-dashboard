import CustomDropdownToggle from 'Common/CustomDropdownToggle';
import { BestProduct } from 'Common/data';
import React from 'react'
import { Card, Col, Dropdown, Image} from 'react-bootstrap'
import { Link } from 'react-router-dom';
import SimpleBar from 'simplebar-react';

const BestSellingProduct = () => {
    return (
        <React.Fragment>
         
            <Col lg={6}>
                <Card className=" card-height-100">
                    <Card.Header className=" d-flex align-items-center">
                        <h4 className="card-title mb-0 flex-grow-1">Best Selling Products</h4>
                        <div className="flex-shrink-0">
                            <Dropdown className="card-header-dropdown">
                                <Dropdown.Toggle variant="a" id="dropdown-basic" className='text-reset dropdown-btn' as={CustomDropdownToggle}>
                                    <span className="fw-semibold text-uppercase">Sort by: </span>
                                    <span className="text-muted align-baseline">Today<i className="bi bi-chevron-down align-baseline ms-1"></i></span>
                                </Dropdown.Toggle>

                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#">Today</Dropdown.Item>
                                    <Dropdown.Item href="#">Yesterday</Dropdown.Item>
                                    <Dropdown.Item href="#">Last 7 Days</Dropdown.Item>
                                    <Dropdown.Item href="#">Last 30 Days</Dropdown.Item>
                                    <Dropdown.Item href="#">This Month</Dropdown.Item>
                                    <Dropdown.Item href="#">Last Month</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </Card.Header>
                    <Card.Body className=" px-0">
                        <SimpleBar className="px-3" style={{maxHeight: "395px"}}>
                            <div className="vstack gap-3">
                            {(BestProduct || []).map ((item:any, key:number) => (
                                <div className="d-flex align-items-center gap-2" key={key}>
                                    <div className="avatar-sm flex-shrink-0">
                                        <div className="avatar-title bg-light rounded">
                                            <Image src={item.img} alt="" className="avatar-xs"/>
                                        </div>
                                    </div>
                                    <div className="flex-grow-1">
                                        <Link to="#">
                                            <h6 className="fs-md mb-2">{item.name}</h6>
                                        </Link>
                                        <ul className="hstack list-unstyled gap-2 mb-0 fs-sm fw-medium text-muted">
                                            <li>
                                                <i className="ph-star align-baseline"></i> {item.star}
                                            </li>
                                            <li>
                                                <i className="ph-shopping-cart align-baseline"></i> {item.cart}
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="text-end">
                                        <h5 className="fs-md text-primary mb-0">{item.price}</h5>
                                    </div>
                                </div>
                                   ))}
                            </div>
                        </SimpleBar>
                    </Card.Body>
                </Card>
            </Col>
           

        </React.Fragment>
    )
}

export default BestSellingProduct;