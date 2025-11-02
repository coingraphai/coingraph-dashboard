import React from 'react'
import ParticlesAuth from './ParticlesAuth'
import { Card, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const AuthLogout = () => {
    document.title = "Log Out| Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <ParticlesAuth>
                <Col xxl={6} className="mx-auto">
                    <Card className="mb-0 border-0 shadow-none mb-0">
                        <Card.Body className="p-sm-5 m-lg-4">
                            <div className="display-5 text-center text-secondary">
                                <i className="bi bi-box-arrow-right"></i>
                            </div>
                            <div className="mt-4 pt-2 text-center">
                                <h5 className="fs-2xl">You are Logged Out</h5>
                                <p className="text-muted">Thank you for using <span className="fw-semibold">judia</span> admin template</p>
                                <div className="mt-4">
                                    <Link to="/auth-signin" className="btn btn-primary w-100">Sign In</Link>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </ParticlesAuth>
        </React.Fragment>
    )
}

export default AuthLogout