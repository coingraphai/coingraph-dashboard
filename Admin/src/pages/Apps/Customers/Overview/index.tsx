import BreadCrumb from 'Common/BreadCrumb'
import React, { useState } from 'react'
import { Button, Card, Col, Container, Dropdown, Row } from 'react-bootstrap'
import back from "assets/images/customer-bg.jpg"
import avatar9 from "assets/images/users/avatar-9.jpg"
import { Link } from 'react-router-dom'
import Navtab from './Navtab'

const OverviewCustomer = () => {

  const [isToggled, setIsToggled] = useState<boolean>(false);
  const handleButtonClick = () => {
    setIsToggled(!isToggled);
  };

  document.title = "OverView | Judia - Admin & Dashboard Template"

  return (
    <React.Fragment>
      <Container fluid={true}>
        <BreadCrumb title='Overview' pageTitle='Customers' iscustombreadcrumb={true} isCustomizer={true} />
        <Row>
          <Col lg={12}>
            <Card>
              <Card.Body className="rounded-top py-5" style={{ backgroundImage: `url(${back})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', }}>
                <div className="py-5 my-2"></div>
              </Card.Body>

              <Card.Body>
                <div>
                  <div className="row mt-n5">
                    <div className="col-sm-auto">
                      <img src={avatar9} alt="" className="avatar-xl rounded p-1 bg-body-secondary" />
                    </div>
                    <div className="col-sm">
                      <div className="mt-4 mt-sm-5">
                        <h5 className="mb-1">
                          Tamara Gibson <i className="bi bi-patch-check-fill align-baseline text-info ms-1"></i>
                        </h5>
                        <p className="text-muted mb-3">Product Designer @themesbrand</p>
                        <p>
                          <i className="bi bi-geo-alt"></i> United Kingdom
                        </p>

                        <ul className="list-unstyled d-flex gap-2 align-items-center flex-wrap mb-0">
                          <li>
                            <Link to="#!" className="d-inline-block avatar-xs">
                              <div className="avatar-title bg-success-subtle text-success rounded">
                                <i className="bi bi-whatsapp"></i>
                              </div>
                            </Link>
                          </li>
                          <li>
                            <Link to="#!" className="d-inline-block avatar-xs">
                              <div className="avatar-title bg-secondary-subtle text-secondary rounded">
                                <i className="bi bi-facebook"></i>
                              </div>
                            </Link>
                          </li>
                          <li>
                            <Link to="#!" className="d-inline-block avatar-xs">
                              <div className="avatar-title bg-danger-subtle text-danger rounded">
                                <i className="bi bi-instagram"></i>
                              </div>
                            </Link>
                          </li>
                          <li>
                            <Link to="#!" className="d-inline-block avatar-xs">
                              <div className="avatar-title bg-warning-subtle text-warning rounded">
                                <i className="bi bi-google"></i>
                              </div>
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-sm-auto">
                      <div className="mt-4 mt-sm-5">
                        <div className="hstack gap-2">
                          <Button variant="subtle-success">Hire Me</Button>
                          <Button variant="outline-secondary" className={`custom-toggle ${isToggled ? '' : 'active'}`} onClick={handleButtonClick}>
                            <span className="icon-off"> <i className="ri-user-unfollow-line align-bottom me-1"></i> Unfollow </span>
                            <span className="icon-on"> <i className="ri-add-line align-bottom me-1"></i> Follow </span>
                          </Button>
                          <Dropdown align='end'>
                            <Dropdown.Toggle variant="subtle-dark" className="btn-icon arrow-none">
                              <i className="bi bi-share"></i>
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="dropdown-menu-end">
                              <Dropdown.Item className="dropdown-item" href="#!">Facebook</Dropdown.Item>
                              <Dropdown.Item className="dropdown-item" href="#!">Instagram</Dropdown.Item>
                              <Dropdown.Item className="dropdown-item" href="#!">Email</Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Nav Tab */}

        <Navtab />

      </Container>
    </React.Fragment>
  )
}

export default OverviewCustomer