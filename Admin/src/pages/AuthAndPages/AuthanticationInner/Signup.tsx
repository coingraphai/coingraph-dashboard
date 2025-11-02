import React, { useState } from 'react'
import ParticlesAuth from './ParticlesAuth'
import { Button, Card, Col, Form } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from "yup";

const Signup = () => {
    const [passwordShow, setPasswordShow] = useState<boolean>(false);
    const navigate = useNavigate();

    const validation: any = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: true,

        initialValues: {
            email: "admin@themesbrand.com",
            username: "admin",
            password: "123456",
        },
        validationSchema: Yup.object({
            email: Yup.string().required("Please Enter Your Email"),
            username: Yup.string().required("Please Enter Your Username"),
            password: Yup.string().required("Please Enter Your Password"),
        }),
        onSubmit: (values) => {
            // dispatch(loginUser(values, props.router.navigate));
            navigate("/dashboard")
        }
    });
    document.title = "Sign up | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <ParticlesAuth>
                <Col xxl={6} className="mx-auto">
                    <Card className="mb-0 border-0 shadow-none mb-0">
                        <Card.Body className="p-sm-5 m-lg-4">
                            <div className="text-center mt-2">
                                <h5 className="fs-3xl">Create your free account</h5>
                                <p className="text-muted">Get your free Judia account now</p>
                            </div>
                            <div className="p-2 mt-5">
                                <Form className="needs-validation"
                                    action="/index"
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        validation.handleSubmit();
                                        return false;
                                    }}>
                                    <Form.Group className="mb-3" controlId="useremail">
                                        <Form.Label>Email <span className="text-danger">*</span></Form.Label>
                                        <Form.Control
                                            type="email"
                                            name='email'
                                            className="form-control bg-light border-light"
                                            placeholder="Enter email address"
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
                                       
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="username">
                                        <Form.Label>Username <span className="text-danger">*</span></Form.Label>
                                        <Form.Control
                                            type="text"
                                            className="form-control bg-light border-light"
                                            placeholder="Enter username" 
                                            onChange={validation.handleChange}
                                                onBlur={validation.handleBlur}
                                                value={validation.values.username || ""}
                                                isInvalid={
                                                    validation.touched.username && validation.errors.username ? true : false
                                                }

                                            />
                                            {validation.touched.username && validation.errors.username ? (
                                                <Form.Control.Feedback type="invalid">{validation.errors.username}</Form.Control.Feedback>
                                            ) : null}
                                      
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="password-input">
                                        <Form.Label>Password <span className="text-danger">*</span></Form.Label>
                                        <div className="position-relative auth-pass-inputgroup">
                                            <Form.Control
                                                type="password"
                                                className="form-control password-input bg-light border-light pe-5"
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
                                            <button className="btn btn-link position-absolute end-0 top-0 text-decoration-none text-muted password-addon" type="button" id="password-addon"  onClick={() => setPasswordShow(!passwordShow)}>
                                                <i className="ri-eye-fill align-middle"></i>
                                            </button>
                                           
                                        </div>
                                    </Form.Group>

                                    <div className="mb-4">
                                        <p className="mb-0 fs-sm text-muted fst-italic">By registering you agree to the Judia <Link to="/pages-term-conditions" className="text-primary text-decoration-underline fst-normal fw-medium">Terms of Use</Link></p>
                                    </div>

                                    <div id="password-contain" className="p-3 bg-light mb-2 rounded">
                                        <h5 className="fs-sm">Password must contain:</h5>
                                        <p id="pass-length" className="invalid fs-xs mb-2">Minimum <b>8 characters</b></p>
                                        <p id="pass-lower" className="invalid fs-xs mb-2">At <b>lowercase</b> letter (a-z)</p>
                                        <p id="pass-upper" className="invalid fs-xs mb-2">At least <b>uppercase</b> letter (A-Z)</p>
                                        <p id="pass-number" className="invalid fs-xs mb-0">A least <b>number</b> (0-9)</p>
                                    </div>

                                    <div className="mt-4">
                                        <Button className="btn btn-primary w-100" type="submit">Sign Up</Button>
                                    </div>

                                    <div className="mt-4 text-center">
                                        <div className="signin-other-title position-relative">
                                            <h5 className="fs-sm mb-4 title text-muted">Create account with</h5>
                                        </div>
                                        <div className='d-flex gap-1 justify-content-center'>
                                            <Button type="button" className="btn btn-subtle-primary btn-icon"><i className="ri-facebook-fill fs-lg"></i></Button>
                                            <Button type="button" className="btn btn-subtle-danger btn-icon "><i className="ri-google-fill fs-lg"></i></Button>
                                            <Button type="button" className="btn btn-subtle-dark btn-icon "><i className="ri-github-fill fs-lg"></i></Button>
                                            <Button type="button" className="btn btn-subtle-info btn-icon "><i className="ri-twitter-fill fs-lg"></i></Button>
                                        </div>
                                    </div>
                                </Form>
                            </div>
                            <div className="mt-4 text-center">
                                <p className="mb-0">Already have an account ? <Link to="/auth-signin" className="fw-semibold text-primary text-decoration-underline">Signin</Link> </p>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

            </ParticlesAuth>
        </React.Fragment>
    )
}

export default Signup