import React from 'react'
import ParticlesAuth from './ParticlesAuth'
import { Button, Card, Col, Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'


const CreatePassword = () => {
    const handlePaste = (event: any) => {
        event.preventDefault();
    };
    document.title = "Create New Password | Judia - Admin & Dashboard Template"
  return (
   <React.Fragment>
    <ParticlesAuth>
    <Col xxl={6} className="mx-auto">
      <Card className="mb-0 border-0 shadow-none mb-0">
        <Card.Body className="p-sm-5 m-lg-4">
          <div className="text-center">
            <h5 className="fs-3xl">Create new password</h5>
            <p className="text-muted mb-5">Your new password must be different from the previous used password.</p>
          </div>

          <div className="p-2">
            <Form action="/auth-signin" id="auth-form">
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <div className="position-relative auth-pass-inputgroup">
                  <Form.Control
                    type="password"
                    className="form-control bg-light border-light pe-5 password-input"
                    placeholder="Enter password"
                    aria-describedby="passwordInput"
                    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                    required
                  />
                  <button className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted password-addon" type="button" id="password-addon">
                    <i className="ri-eye-fill align-middle"></i>
                  </button>
                </div>
                <Form.Text id="passwordInput">Your password must be 8-20 characters long.</Form.Text>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Confirm Password</Form.Label>
                <div className="position-relative auth-pass-inputgroup mb-3">
                  <Form.Control
                    type="password"
                    className="form-control bg-light border-light pe-5 password-input"
                    placeholder="Confirm password"
                    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                    onPaste={handlePaste} required 
                  />
                  <button className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted password-addon" type="button">
                    <i className="ri-eye-fill align-middle"></i>
                  </button>
                </div>
              </Form.Group>

              <div id="password-contain" className="p-3 bg-light mb-2 rounded">
                <h5 className="fs-sm">Password must contain:</h5>
                <p id="pass-length" className="invalid fs-xs mb-2">Minimum <b>8 characters</b></p>
                <p id="pass-lower" className="invalid fs-xs mb-2">At <b>lowercase</b> letter (a-z)</p>
                <p id="pass-upper" className="invalid fs-xs mb-2">At least <b>uppercase</b> letter (A-Z)</p>
                <p id="pass-number" className="invalid fs-xs mb-0">At least <b>number</b> (0-9)</p>
              </div>

              <Form.Group className="form-check form-check-primary">
                <Form.Check.Input className="form-check-input" type="checkbox" value="" id="auth-remember-check" />
                <Form.Check.Label className="form-check-label" htmlFor="auth-remember-check">Remember me</Form.Check.Label>
              </Form.Group>

              <div className="mt-4">
                <Button className="btn btn-primary w-100" type="submit">Reset Password</Button>
              </div>
            </Form>
          </div>

          <div className="mt-4 text-center">
            <p className="mb-0">Wait, I remember my password... <Link to="/auth-signin" className="fw-semibold text-primary text-decoration-underline">Click here</Link></p>
          </div>
        </Card.Body>
      </Card>
    </Col>
    </ParticlesAuth>
   </React.Fragment>
  )
}

export default CreatePassword