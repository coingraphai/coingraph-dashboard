import React from 'react'
import ParticlesAuth from './ParticlesAuth'
import { Card, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const SuccessMessage = () => {
    document.title = "Success Message | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <ParticlesAuth>
                <Col xxl={6} className="mx-auto">
                    <Card className="mb-0 border-0 shadow-none mb-0">
                        <Card.Body className="p-sm-5 m-lg-4">
                            <div className="avatar-lg mx-auto mt-2">
                                <div className="avatar-title bg-body-secondary text-success display-5 rounded-circle">
                                    <i className="bi bi-emoji-smile"></i>
                                </div>
                            </div>
                            <div className="mt-4 text-center">
                                <h4>Well done !</h4>
                                <p className="text-muted mx-4">Aww yeah, you successfully read this important message.</p>
                                <div className="mt-4">
                                    <Link to="/auth-signin" className="btn btn-primary w-100">Back to Dashboard</Link>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </ParticlesAuth>
        </React.Fragment>
    )
}

export default SuccessMessage