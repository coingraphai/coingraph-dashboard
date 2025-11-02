import React from 'react'
import ParticlesAuth from './ParticlesAuth'
import { Button, Card, Col, Form, Image } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup'
import user from 'assets/images/users/avatar-1.jpg'

const LockScreen = () => {
   
        // const [passwordShow, setPasswordShow] = useState<boolean>(false);
        const navigate = useNavigate();
    
        const validation: any = useFormik({
            // enableReinitialize : use this flag when initial values needs to be changed
            enableReinitialize: true,
    
            initialValues: {
               
                password: "123456",
            },
            validationSchema: Yup.object({
              
                password: Yup.string().required("Please Enter Your Password"),
            }),
            onSubmit: (values) => {
                // dispatch(loginUser(values, props.router.navigate));
                navigate("/dashboard")
            }
        });
        document.title = "Lock Screen | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <ParticlesAuth>
                <Col xxl={6} className="mx-auto">
                    <Card className="mb-0 border-0 shadow-none mb-0">
                        <Card.Body className="p-sm-5 m-lg-4">
                            <div className="text-center">
                                <h5 className="fs-3xl">Lock Screen</h5>
                                <p className="text-muted mb-4">Enter your password to unlock the screen!</p>
                            </div>
                            <div className="user-thumb text-center">
                                <Image src={user} className="rounded-circle img-thumbnail avatar-lg" alt="thumbnail" />
                                <h5 className="font-size-15 mt-3">Hi ! Sophia Bethany</h5>
                            </div>
                            <div className="p-2 mt-4">
                                <Form action='/Index'
                                 onSubmit={(e) => {
                                    e.preventDefault();
                                    validation.handleSubmit();
                                    return false;
                                }}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Password or Pin</Form.Label>
                                        <Form.Control 
                                        type="password" 
                                        name='password' 
                                        className="form-control password-input" 
                                        id="userpassword" 
                                        placeholder="Enter password or pin" 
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
                                    </Form.Group>
                                    <div className="mb-2 mt-4">
                                        <Button className="btn btn-primary w-100" type="submit">Unlock</Button>
                                    </div>
                                </Form>
                            </div>
                            <div className="mt-4 text-center">
                                <p className="mb-0">Not you ? return <Link to="/auth-signin" className="fw-semibold text-primary text-decoration-underline">Signin</Link> </p>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </ParticlesAuth>
        </React.Fragment>
    )
}

export default LockScreen