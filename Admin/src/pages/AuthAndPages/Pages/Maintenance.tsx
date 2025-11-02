import React from 'react'
import ParticlesAuth from '../AuthanticationInner/ParticlesAuth'
import { Card, Col, Image, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import img from 'assets/images/auth/maintenance.png'

const Maintenance = () => {
    document.title = "Maintenance | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <ParticlesAuth>
                <Col xxl={6} className=" mx-auto">
                    <Card className=" mb-0 border-0 shadow-none mb-0">
                        <Card.Body className=" p-sm-5 m-lg-4">
                            <div className="text-center">
                                <div className="mb-5">
                                    <h3>Site is Under Maintenance</h3>
                                    <p className="text-muted fs-md">Please check back in sometime</p>
                                </div>
                                <Row className=" justify-content-center">
                                    <div className="col-xl-8 col-sm-5 col-8">
                                        <Image src={img} alt="" className="img-fluid" />
                                    </div>
                                </Row>
                                <div className="mt-4 pt-3">
                                    <Link to="/index" className="btn btn-primary"><i className="bi bi-house me-1"></i> Back to Home</Link>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </ParticlesAuth>
        </React.Fragment>
    )
}

export default Maintenance