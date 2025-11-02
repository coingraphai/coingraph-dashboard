import BreadCrumb from 'Common/BreadCrumb'
import React, { useState } from 'react'
import { Button, Card, Col, Container, Image, Nav, Row, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'

// image
import pattern from 'assets/images/effect-pattern/abc.svg'
import avatar1 from 'assets/images/users/avatar-1.jpg'
import logo1 from 'assets/images/brands/opera.png'
import logo2 from 'assets/images/brands/chrome.png'
import logo3 from 'assets/images/brands/safari.png'
import logo4 from 'assets/images/brands/firefox.png'
import logo5 from 'assets/images/brands/microsoft.png'
import logo6 from 'assets/images/brands/cloud-computing.png'
import Overview from './Overview'
import MyWallet from './MyWallet'
import Integration from './Integration'
import Settings from './Settings'
import ChangePassword from './ChangePassword'


const Profile = () => {
    const [isToggled, setIsToggled] = useState<boolean>(false);

    const handleButtonClick = () => {
        setIsToggled(!isToggled);
    };

    document.title = "Profile | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} title='Profile' pageTitle='Pages' isCustomizer={true} />
                <Card>
                    <div className="card-body rounded-top py-5 bg-danger-subtle" style={{
                        backgroundImage: `url(${pattern})`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right',
                    }}>
                        <div className="py-5 my-2"></div>
                    </div>
                    <Card.Body>
                        <div className="mt-n5">
                            <div className="mt-n2 row g-3 g-sm-0 align-items-end gap-3">

                                <div className="col-sm-auto">
                                    <div className="position-relative d-inline-block">
                                        <img src={avatar1} alt="" className="avatar-xl rounded p-1 bg-body-secondary" />
                                        <span className="position-absolute profile-dot bg-success rounded-circle"><span className="visually-hidden">unread messages</span></span>
                                    </div>
                                </div>
                                <div className="col-sm">
                                    <div className="mt-4">
                                        <h5>Sophia Bethany <i className="bi bi-patch-check-fill align-baseline text-info ms-1"></i></h5>
                                        <p className="text-muted mb-3">Fashion & Graphic Designer</p>
                                    </div>
                                </div>
                                <div className="col-sm-auto mb-3">
                                    <div className="hstack gap-2">
                                        <button className="btn btn-subtle-success">Hire Now</button>
                                        <Button
                                            type="button"
                                            variant="outline-secondary"
                                            className={`custom-toggle ${isToggled ? '' : 'active'}`}
                                            aria-pressed="false"
                                            onClick={handleButtonClick}>

                                            <span className="icon-off"><i className="ri-user-unfollow-line align-bottom me-1"></i> Unfollow</span>
                                            <span className="icon-on"><i className="ri-add-line align-bottom me-1"></i> Follow</span>


                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Row className="g-lg-4 g-3 mt-2">
                            <Col lg={3} md={6}>
                                <div>
                                    <p className="text-muted text-uppercase fs-sm mb-1">Location</p>
                                    <h6 className="mb-0 lh-base fs-md">Los Angeles, California</h6>
                                </div>
                            </Col>
                            <Col lg={3} md={6}>
                                <div>
                                    <p className="text-muted text-uppercase fs-sm mb-1">Email</p>
                                    <h6 className="mb-0 lh-base fs-md"><Link to="#" className="text-reset">sophiabethany@judia.com</Link></h6>
                                </div>
                            </Col>
                            <Col lg={3} md={6}>
                                <div>
                                    <p className="text-muted text-uppercase fs-sm mb-1">Phone No</p>
                                    <h6 className="mb-0 lh-base fs-md"><Link to="#" className="text-reset">+(254) 617 219 6245</Link></h6>
                                </div>
                            </Col>
                            <Col lg={3} md={6}>
                                <div>
                                    <p className="text-muted text-uppercase fs-sm mb-1">Website</p>
                                    <h6 className="mb-0 lh-base fs-md"><Link to="#" className="text-reset">www.themesbrand.com</Link></h6>
                                </div>
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>

                <Card>
                    <Card.Header className="d-flex align-items-center gap-3">
                        <h5 className="card-title mb-0">Enterprise Companies with work</h5>
                        <Link to="#" className="icon-link icon-link-hover ms-auto">View All <i className="bi bi-arrow-right"></i></Link>
                    </Card.Header>
                    <Card.Body className="hstack gap-3 flex-wrap">
                        <Image src={logo1} alt="" className="avatar-xs" />
                        <Image src={logo2} alt="" className="avatar-xs" />
                        <Image src={logo3} alt="" className="avatar-xs" />
                        <Image src={logo4} alt="" className="avatar-xs" />
                        <Image src={logo5} alt="" className="avatar-xs" />
                        <Image src={logo6} alt="" className="avatar-xs" />
                    </Card.Body>
                </Card>

                <Card>
                    <Card.Body>
                        <Row>
                            <Tab.Container defaultActiveKey="overview-tab">
                                <Col md={3}>
                                    <div className="bg-light p-3 rounded">
                                        <Nav className="flex-md-column text-center gap-2" id="v-pills-tab" variant='pills'>
                                            <Nav.Item>
                                                <Nav.Link eventKey="overview-tab">Overview</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="myWallets-tab" >My Wallets</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="integration-tab" >Integration</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="settings-tab" >Settings</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item>
                                                <Nav.Link eventKey="changePassword-tab" >Changes Password</Nav.Link>
                                            </Nav.Item>
                                        </Nav>
                                    </div>
                                </Col>
                                <Col md={9}>
                                    <Tab.Content>
                                        <Overview />
                                        <MyWallet />
                                        <Integration />
                                        <Settings />
                                        <ChangePassword />
                                    </Tab.Content>
                                </Col>
                            </Tab.Container>
                        </Row>
                    </Card.Body>
                </Card>
            </Container>
        </React.Fragment >
    )
}

export default Profile