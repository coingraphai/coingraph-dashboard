import React, { useState } from 'react'
import ParticlesAuth from './ParticlesAuth'
import { Button, Card, Col, Form } from 'react-bootstrap'
import { useFormik } from 'formik';
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";


const Signin = () => {
    const [passwordShow, setPasswordShow] = useState<boolean>(false);
    const navigate = useNavigate();

    const validation: any = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: true,

        initialValues: {
            email: "admin@themesbrand.com",
            password: "123456",
        },
        validationSchema: Yup.object({
            email: Yup.string().required("Please Enter Your Email"),
            password: Yup.string().required("Please Enter Your Password"),
        }),
        onSubmit: (values) => {
            // dispatch(loginUser(values, props.router.navigate));
            navigate("/dashboard")
        }
    });
    document.title = "Sign in | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <ParticlesAuth>
                <Col xxl={6} className="mx-auto">
                    <Card className="mb-0 border-0 shadow-none mb-0">
                        <Card.Body className="p-sm-5">
                            <div className="text-center mt-5">
                                <h5 className="fs-3xl">Welcome Back</h5>
                                <p className="text-muted">Sign in to continue to Judia.</p>
                            </div>
                            <div className="p-2 mt-5">
                                <Form
                                    action='/dashboard'
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        validation.handleSubmit();
                                        return false;
                                    }}
                                    >
                                    <Form.Group className="mb-3" controlId="username">
                                        <Form.Label>Username <span className="text-danger">*</span></Form.Label>
                                        <div className="position-relative">
                                            <Form.Control
                                                type="email"
                                                name='email'
                                                className="form-control bg-light border-light password-input"
                                                placeholder="Enter username"
                                                onChange={validation.handleChange}
                                                onBlur={validation.handleBlur}
                                                value={validation.values.email || ""}
                                                isInvalid={
                                                    validation.touched.email && validation.errors.email ? true : false
                                                }

                                            />
                                            {validation.touched.email && validation.errors.email ? (
                                                <Form.Control.Feedback type="invalid">{validation.errors.email}</Form.Control.Feedback>
                                            ) : null}
                                        </div>
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="password-input">
                                        <div className="float-end">
                                            <Link to="/auth-pass-reset" className="text-muted">Forgot password?</Link>
                                        </div>
                                        <Form.Label>Password <span className="text-danger">*</span></Form.Label>
                                        <div className="position-relative auth-pass-inputgroup mb-3">
                                            <Form.Control
                                                type={passwordShow ? "text" : "password"}
                                                name='password'
                                                className="form-control bg-light border-light pe-5 password-input"
                                                placeholder="Enter password"
                                                value={validation.values.password || ""}
                                                onChange={validation.handleChange}
                                                onBlur={validation.handleBlur}
                                                isInvalid={
                                                    validation.touched.password && validation.errors.password ? true : false
                                                }
                                            />
                                            {validation.touched.password && validation.errors.password ? (
                                                <Form.Control.Feedback type="invalid">{validation.errors.password}</Form.Control.Feedback>
                                            ) : null}
                                            <button className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted password-addon" type="button" id="password-addon" onClick={() => setPasswordShow(!passwordShow)}>
                                                <i className="ri-eye-fill align-middle"></i>
                                            </button>
                                        </div>
                                    </Form.Group>

                                    <Form.Check className="mb-3" id="auth-remember-check">
                                        <Form.Check.Input type="checkbox" />
                                        <Form.Check.Label>Remember me</Form.Check.Label>
                                    </Form.Check>

                                    <div className="mt-4">
                                        <Button className="btn btn-primary w-100" type="submit">Sign In</Button>
                                    </div>

                                    <div className="mt-4 pt-2 text-center">
                                        <div className="signin-other-title position-relative">
                                            <h5 className="fs-sm mb-4 title">Sign In with</h5>
                                        </div>
                                        <div className="pt-2 hstack gap-2 justify-content-center">
                                            <Button type="button" className="btn btn-subtle-primary btn-icon">
                                                <i className="ri-facebook-fill fs-lg"></i>
                                            </Button>
                                            <Button type="button" className="btn btn-subtle-danger btn-icon">
                                                <i className="ri-google-fill fs-lg"></i>
                                            </Button>
                                            <Button type="button" className="btn btn-subtle-dark btn-icon">
                                                <i className="ri-github-fill fs-lg"></i>
                                            </Button>
                                            <Button type="button" className="btn btn-subtle-info btn-icon">
                                                <i className="ri-twitter-fill fs-lg"></i>
                                            </Button>
                                        </div>
                                    </div>
                                </Form>

                                <div className="text-center mt-5">
                                    <p className="mb-0">Don't have an account? <Link to="/auth-signup" className="fw-semibold text-secondary text-decoration-underline">SignUp</Link> </p>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </ParticlesAuth>
        </React.Fragment>
    )
}

export default Signin