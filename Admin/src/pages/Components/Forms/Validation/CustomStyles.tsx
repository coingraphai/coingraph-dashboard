import React from 'react'
import { Button, Card, Col, Form, InputGroup, Row, Tab } from 'react-bootstrap'
import * as Yup from "yup";
import { useFormik } from 'formik';
import Feedback from 'react-bootstrap/esm/Feedback';
import { AccordionsCode, AccordionsHeader } from 'pages/Components/BaseUi/UiAccordions/Accordion';
import { CustomStylesCode } from './BasicElementCode';

const CustomStyles = () => {
    // Form validation
    const validation = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: true,

        initialValues: {
            firstname: "",
            lastname: "",
            username: "",
            city: "",
            state: "",
            zip: "",
        },
        validationSchema: Yup.object({
            firstname: Yup.string().required("Please Enter Your First Name"),
            lastname: Yup.string().required("Please Enter Your Last Name"),
            username: Yup.string().required("Please Enter Your User Name"),
            city: Yup.string().required("Please Enter Your City"),
            state: Yup.string().required("Please Enter Your State"),
            zip: Yup.string().required("Please Enter Your Zip"),
        }),
        onSubmit: (values) => {
            // console.log("values", values);
        },
    });


    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="Preview">
                <Row>
                    <Col lg={12}>
                        <Card>
                            <AccordionsHeader
                                title="Custom Styles"
                                description={`For custom Bootstrap form validation messages, you’ll need to add the <code>novalidate</code> boolean attribute to your <code>&lt;form&gt;</code>. This disables the browser default feedback tooltips, but still provides access to the form validation APIs in JavaScript. Try to submit the form below; our JavaScript will intercept the submit button and relay feedback to you. When attempting to submit, you’ll see the <code>:invalid</code> and <code>:valid</code> styles applied to your form controls.`}
                            />
                            <Tab.Content as={Card.Body}>
                                <Tab.Pane eventKey="Preview">
                                    <Form
                                        className="needs-validation"
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                            validation.handleSubmit();
                                            return false;
                                        }}
                                    >
                                        <Row>
                                            <Col md={4}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label htmlFor="validationCustom01">First name</Form.Label>
                                                    <Form.Control
                                                        name="firstname"
                                                        placeholder="Mark"
                                                        type="text"
                                                        id="validationCustom01"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.firstname || ''}
                                                        isInvalid={validation.touched.firstname && !!validation.errors.firstname}
                                                    />
                                                    {validation.touched.firstname && validation.errors.firstname && (
                                                        <Feedback type="invalid">{validation.errors.firstname}</Feedback>
                                                    )}
                                                </Form.Group>
                                            </Col>
                                            <Col md={4}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label htmlFor="validationCustom02">Last name</Form.Label>
                                                    <Form.Control
                                                        name="lastname"
                                                        placeholder="Otto"
                                                        type="text"
                                                        id="validationCustom02"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.lastname || ''}
                                                        isInvalid={validation.touched.lastname && !!validation.errors.lastname}
                                                    />
                                                    {validation.touched.lastname && validation.errors.lastname && (
                                                        <Feedback type="invalid">{validation.errors.lastname}</Feedback>
                                                    )}
                                                </Form.Group>
                                            </Col>
                                            <Col md={4}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label htmlFor="validationTooltipUsername">Username</Form.Label>
                                                    <InputGroup hasValidation>
                                                        <InputGroup.Text id="inputGroupPrepend2">@</InputGroup.Text>
                                                        <Form.Control
                                                            name="username"
                                                            type="text"
                                                            className="form-control"
                                                            id="validationTooltipUsername"
                                                            onChange={validation.handleChange}
                                                            onBlur={validation.handleBlur}
                                                            value={validation.values.username || ''}
                                                            isInvalid={validation.touched.username && !!validation.errors.username}
                                                        />
                                                        {validation.touched.username && validation.errors.username && (
                                                            <Form.Control.Feedback type="invalid">
                                                                {validation.errors.username}
                                                            </Form.Control.Feedback>
                                                        )}
                                                    </InputGroup>
                                                </Form.Group>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col md="6">
                                                <Form.Group className="mb-3">
                                                    <Form.Label htmlFor="validationCustom03">City</Form.Label>
                                                    <Form.Control
                                                        name="city"
                                                        placeholder="City"
                                                        type="text"
                                                        id="validationCustom03"
                                                        className="form-control"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.city || ''}
                                                        isInvalid={validation.touched.city && !!validation.errors.city}
                                                    />
                                                    {validation.touched.city && validation.errors.city && (
                                                        <Feedback type="invalid">{validation.errors.city}</Feedback>
                                                    )}
                                                </Form.Group>
                                            </Col>
                                            <Col md="3">
                                                <Form.Group className="mb-3">
                                                    <Form.Label htmlFor="validationCustom04">State</Form.Label>
                                                    <Form.Control
                                                        name="state"
                                                        placeholder="State"
                                                        type="text"
                                                        className="form-control"
                                                        id="validationCustom04"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.state || ''}
                                                        isInvalid={validation.touched.state && !!validation.errors.state}
                                                    />
                                                    {validation.touched.state && validation.errors.state && (
                                                        <Feedback type="invalid">{validation.errors.state}</Feedback>
                                                    )}
                                                </Form.Group>
                                            </Col>
                                            <Col md="3">
                                                <Form.Group className="mb-3">
                                                    <Form.Label htmlFor="validationCustom05">Zip</Form.Label>
                                                    <Form.Control
                                                        name="zip"
                                                        placeholder="Zip"
                                                        type="text"
                                                        className="form-control"
                                                        id="validationCustom05"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.zip || ''}
                                                        isInvalid={validation.touched.zip && !!validation.errors.zip}
                                                    />
                                                    {validation.touched.zip && validation.errors.zip && (
                                                        <Feedback type="invalid">{validation.errors.zip}</Feedback>
                                                    )}
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Form.Group className="mb-3">
                                            <Form.Check
                                                required
                                                label="Agree to terms and conditions"
                                                feedback="You must agree before submitting."
                                                feedbackType="invalid"
                                            />
                                        </Form.Group>
                                        <Button type="submit">Submit form</Button>
                                    </Form>
                                </Tab.Pane>
                                <Tab.Pane eventKey="HTML">
                                    <AccordionsCode accordionscodes={<CustomStylesCode />} height={310} />
                                </Tab.Pane>
                            </Tab.Content>
                        </Card>
                    </Col>
                </Row>
            </Tab.Container>
        </React.Fragment >
    )
}

export default CustomStyles