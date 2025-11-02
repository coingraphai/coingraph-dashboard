import BreadCrumb from 'Common/BreadCrumb'
import { avatars, listwidget } from 'Common/data'
import React, { useState } from 'react'
import { Button, Card, Col, Container, OverlayTrigger, Row, Tooltip } from 'react-bootstrap'
import CountUp from 'react-countup'
import { Link } from 'react-router-dom'
import ListTable from './ListTable'

const Listview = () => {

    document.title = "List View | Judia - Admin & Dashboard Template"

      // modal

  const [isShow, setIsShow] = useState<boolean>(false)

  const hideModal = () => {
    setIsShow(!isShow);
  };

    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb title='List View' pageTitle='Customers' iscustombreadcrumb={true} isCustomizer={true} />

                {/* Widget */}

                <Row>
                    {listwidget.map((item: any, index: any) => (
                        <Col key={index} xl className="col-sm-6">
                            <Card>
                                <Card.Body>

                                    <div className="d-flex align-items-center mb-3">

                                        <p className="fs-md mb-0 flex-grow-1">{item.title}</p>
                                        {item.percent ?
                                            <p className="text-success mb-0">
                                                <i className="bi bi-arrow-up align-baseline"></i> {item.percent}
                                            </p> : ""}

                                    </div>

                                    <h3 className="fw-semibold mb-0">
                                        <CountUp className="counter-value" start={0} end={item.value}></CountUp>
                                    </h3>

                                </Card.Body>
                            </Card>
                        </Col>
                    ))}

                    <Col xl={4} sm={6}>
                        <Card>
                            <Card.Body>
                                <p className="fs-md">Active Members</p>
                                <div className="d-flex align-items-center">
                                    <h3 className="fw-semibold flex-grow-1 mb-0">
                                        <CountUp className="counter-value" start={0} end={3584}></CountUp>
                                    </h3>
                                    <div className="flex-shrink-0">
                                        <div className="avatar-group">
                                            {avatars.map((avatar: any, index: any) => (
                                                <OverlayTrigger
                                                    key={index}
                                                    placement="top"
                                                    overlay={<Tooltip>{avatar.name}</Tooltip>}
                                                >
                                                    {
                                                        avatar.image
                                                            ?
                                                            <Link to="#" className="avatar-group-item">
                                                                <img
                                                                    src={avatar.image}
                                                                    alt={avatar.name}
                                                                    className="rounded-circle avatar-xxs"
                                                                />
                                                            </Link>
                                                            :
                                                            <Link to="#" className="avatar-group-item" >
                                                                <div className="avatar-xxs">
                                                                    <div className={`avatar-title rounded-circle ${avatar.color}`}>
                                                                        {avatar.text}
                                                                    </div>
                                                                </div>
                                                            </Link>
                                                    }
                                                </OverlayTrigger>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Table */}

                <Row>
                    <Col lg={12}>
                        <Card id="customerList">

                            <Card.Header className='d-flex align-items-center'>
                                <h5 className="card-title flex-grow-1 mb-0">All Customers</h5>
                                <div className="flex-shrink-0">
                                    <Button variant="outline-danger" className="d-none" id="remove-actions"
                                    // onClick={deleteMultiple}
                                    >
                                        <i className="ri-delete-bin-2-line"></i>
                                    </Button>
                                    <Button variant="primary" className="add-btn" data-bs-toggle="modal" data-bs-target="#showModal" onClick={hideModal}>
                                        <i className="bi bi-plus align-baseline"></i> Add Customer
                                    </Button>
                                </div>
                            </Card.Header>

                            <Card.Body className="pt-2">
                                <div className="table-card">
                                    <ListTable hideModal={hideModal} isShow={isShow} setIsShow={setIsShow}  />
                                </div>
                            </Card.Body>

                        </Card>
                    </Col>
                </Row>

            </Container>
            
        </React.Fragment>
    )
}

export default Listview