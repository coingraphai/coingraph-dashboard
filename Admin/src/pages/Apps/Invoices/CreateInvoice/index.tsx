import BreadCrumb from 'Common/BreadCrumb'
import React, { useEffect, useState } from 'react'
import { Button, Card, Col, Container, Form, Row, Table } from 'react-bootstrap'

import { useFormik } from 'formik'
import * as Yup from "yup";

import Flatpickr from "react-flatpickr";
import { Link } from 'react-router-dom';
import Select from 'react-select';

import signatureImage from "assets/images/invoice-signature.svg"
import logoDark from "assets/images/logo-dark.png";
interface options {
    label: string;
    value: string;
}
interface selectType {
    options: options[]
}
interface product {
    id: number;
    product_name: string;
    Product_details: string;
    rate: string;
    count: string;
    amount: string;
}

const CreateInvoice = () => {

    document.title = "Create Invoice | Judia - Admin & Dashboard Template"

    const [ispaymentDetails, setispaymentDetails] = useState<any>();
    const [count, setCount] = useState<number>(0);
    const [tax, setTax] = useState<number>(0);
    const [dis, setDis] = useState<number>(0);
    const [charge, setCharge] = useState<number>(0);
    const [rateSign, setRateSign] = useState<string>("$");
    const [subTotal, setSubTotal] = useState<number>(0);
    const [productDetails, setProductDetails] = useState<product[]>([{
        id: 1,
        product_name: "",
        Product_details: "",
        rate: "",
        count: "0",
        amount: "",
    }]);
    //selector
    const paymentdetails: selectType[] = [
        {
            options: [
                { label: "Payment Method", value: "Payment Method" },
                { label: "Mastercard", value: "Mastercard" },
                { label: "Credit Card", value: "Credit Card" },
                { label: "Visa", value: "Visa" },
                { label: "Paypal", value: "Paypal" },
            ],
        },
    ];

    const allstatus: selectType[] = [
        {
            options: [
                { label: "Select Payment Status", value: "Select Payment Status" },
                { label: "Paid", value: "Paid" },
                { label: "Unpaid", value: "Unpaid" },
                { label: "Refund", value: "Refund" },
            ],
        },
    ];

    function handleispaymentDetails(selectedOption: any) {
        setispaymentDetails(selectedOption);
    }

    // add new product
    const handleProducts = () => {
        const newProduct: product = {
            id: Math.floor(Math.random() * (30 - 20)) + 20,
            product_name: "",
            Product_details: "",
            rate: "",
            count: "0",
            amount: "",
        };
        setProductDetails([...productDetails, newProduct]);
    }

    const handleFieldChange = (index: number, fieldName: keyof product, value: any) => {
        const updatedProductDetails: any = [...productDetails];
        updatedProductDetails[index][fieldName] = value;
        setProductDetails(updatedProductDetails);
        validation.setFieldValue(fieldName, value);
        if (fieldName === "amount") {
            setSubTotal(
                updatedProductDetails.reduce(
                    (total: any, product: any) => total + parseFloat(product.amount || "0"),
                    0
                )
            );
        }
    };

    const handleChangeCountChange = (index: number, value: any) => {
        const updatedProductDetails = [...productDetails];
        updatedProductDetails[index].count = value;
        setProductDetails(updatedProductDetails);
        setCount(value)
    };
    //delete product
    const handleDelete = (id: any) => {
        setProductDetails(productDetails.filter((i: any) => i.id.toString() !== id.toString()))
    }

    // set total  dic, tax, chanrge
    useEffect(() => {
        let tax = (0.125 * subTotal);
        let dis = (0.15 * subTotal);

        if (subTotal !== 0) {
            setCharge(65);
        } else {
            setCharge(0);

        }
        setTax(tax);
        setDis(dis);
    }, [subTotal]);


    // validation
    const validation: any = useFormik({
        enableReinitialize: true,

        initialValues: {
            postalcode: "",
            registration: "",
            email: "",
            website: "",
            contact: "",
            invoiceId: "",
            date: "",
            name: "",
            status: "",
            country: "",
            amount: "",
            billing_address: "",
            billing_phone: "",
            billing_taxno: "",
            shipping_name: "",
            shipping_address: "",
            shipping_phone: "",
            shipping_taxno: "",
            product_name: "",
        },
        validationSchema: Yup.object({
            postalcode: Yup.string().required("This field is required"),
            registration: Yup.string().required("Please Enter a registration no"),
            email: Yup.string().required("Please Enter a Email"),
            website: Yup.string().required("Please Enter a website"),
            contact: Yup.string().required("Please Enter a contact number"),
            invoiceId: Yup.string().required("This field is required"),
            name: Yup.string().required("Please Enter a Full name"),
            // country: Yup.string().required("Please Enter a Country"),
            billing_address: Yup.string().required("Please Enter a Address"),
            billing_phone: Yup.string().required("Please Enter a Phone Number"),
            billing_taxno: Yup.string().required("Please Enter a tax Number"),
            shipping_name: Yup.string().required("Please Enter a Full name"),
            shipping_address: Yup.string().required("Please Enter a Address"),
            shipping_phone: Yup.string().required("Please Enter a Phone Number"),
            shipping_taxno: Yup.string().required("Please enter a tax Number"),
            product_name: Yup.string().required("Please Enter a product Name"),
            rate: Yup.number().required("Rate is required").min(0.01, "Rate must be greater than or equal to 0.01"),
        }),
        onSubmit: (values: any) => {

            validation.resetForm();
        },
    });

    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb title='Create Invoice' pageTitle='Invoice' iscustombreadcrumb={true} isCustomizer={true} />

                <Row className="justify-content-center">
                    <Col xxl={9}>
                        <Form className="needs-validation" id="invoice_form" noValidate autoComplete="off" onSubmit={(e: any) => {
                            e.preventDefault();
                            validation.handleSubmit();
                            return false;
                        }}>
                            <Card className="overflow-hidden">
                                <div className="invoice-effect-top position-absolute end-0">
                                    <svg version="1.2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 333" width="500" height="333">
                                        <title>5177222-ai</title>
                                        <defs>
                                            <linearGradient id="g1" x1="360.1" y1="223.5" x2="360.1" y2="50.7" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#22a7c6" />
                                                <stop offset=".999" stopColor="#6dd5ed" />
                                            </linearGradient>
                                            <linearGradient id="g2" x1="431.6" y1="303.6" x2="431.6" y2="176.8" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#22a7c6" />
                                                <stop offset=".999" stopColor="#6dd5ed" />
                                            </linearGradient>
                                            <linearGradient id="g3" x1="166" y1="65.3" x2="166" y2="-60" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#22a7c6" />
                                                <stop offset=".999" stopColor="#6dd5ed" />
                                            </linearGradient>
                                            <linearGradient id="g4" x1="355.6" y1="136.1" x2="355.6" y2="-60" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#22a7c6" />
                                                <stop offset=".999" stopColor="#6dd5ed" />
                                            </linearGradient>
                                            <linearGradient id="g5" x1="240.7" y1="44.9" x2="240.7" y2="-60" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#2b32b2" />
                                                <stop offset=".999" stopColor="#1488cc" />
                                            </linearGradient>
                                            <linearGradient id="g6" x1="445.8" y1="244.8" x2="445.8" y2="124.9" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#2b32b2" />
                                                <stop offset=".999" stopColor="#1488cc" />
                                            </linearGradient>
                                            <linearGradient id="g7" x1="495.4" y1="304.9" x2="495.4" y2="240.5" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#2b32b2" />
                                                <stop offset=".999" stopColor="#1488cc" />
                                            </linearGradient>
                                            <linearGradient id="g8" x1="339.4" y1="137.9" x2="339.4" y2="24.7" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#2b32b2" />
                                                <stop offset=".999" stopColor="#1488cc" />
                                            </linearGradient>
                                            <linearGradient id="g9" x1="408.2" y1="124.5" x2="408.2" y2="-15.3" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#2b32b2" />
                                                <stop offset=".999" stopColor="#1488cc" />
                                            </linearGradient>
                                            <linearGradient id="g10" x1="415.8" y1="66.3" x2="415.8" y2="-60" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#22a7c6" />
                                                <stop offset=".999" stopColor="#6dd5ed" />
                                            </linearGradient>
                                            <linearGradient id="g11" x1="432.6" y1="-4.5" x2="432.6" y2="-60" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#24a8c7" />
                                                <stop offset=".997" stopColor="#61cee7" />
                                                <stop offset="1" stopColor="#61cee7" />
                                            </linearGradient>
                                            <linearGradient id="g12" x1="119.1" y1="20.1" x2="119.1" y2="-60" gradientUnits="userSpaceOnUse">
                                                <stop offset="0" stopColor="#2b32b2" />
                                                <stop offset=".999" stopColor="#1488cc" />
                                            </linearGradient>
                                        </defs>
                                        <g id="BACKGROUND">
                                            <g id="&lt;Group&gt;">
                                                <g id="&lt;Group&gt;">
                                                </g>
                                                <g id="&lt;Group&gt;" style={{ opacity: "0.5" }}>
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Path&gt;" className="s0" d="m253.1-23.3l44.9 44.8-44.9 44.8-44.8-44.8z" style={{ fill: '#ceecf4' }} />
                                                    </g>
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Path&gt;" className="s0" d="m477.2-17.4l50 50-50 50-50.1-50z" style={{ fill: '#ceecf4' }} />
                                                    </g>
                                                    <path id="&lt;Path&gt;" className="s0" d="m566 237.2v-84.8l-13.4-13.4-55.9 55.8 55.9 55.9z" style={{ fill: '#ceecf4' }} />
                                                    <path id="&lt;Path&gt;" className="s0" d="m566-32.4v-20.4l-7.2-7.2h-46.4l-17.4 17.4 40.6 40.6z" style={{ fill: '#ceecf4' }} />
                                                    <path id="&lt;Path&gt;" className="s0" d="m420.8-24.4l-35.6-35.6h-76.1l-35.6 35.6 73.6 73.5z" style={{ fill: '#ceecf4' }} />
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Path&gt;" className="s0" d="m430.9 81.1l67.5 67.5-67.5 67.5-67.6-67.5z" style={{ fill: '#ceecf4' }} />
                                                    </g>
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Path&gt;" className="s0" d="m338.3 45.2l54.6 54.6-54.6 54.5-54.7-54.5z" style={{ fill: '#ceecf4' }} />
                                                    </g>
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Path&gt;" className="s0" d="m472.4 225.5l40.7 40.6-40.7 40.6-40.6-40.6z" style={{ fill: '#ceecf4' }} />
                                                    </g>
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Path&gt;" className="s0" d="m401.4 210.4l25.2 25.2-25.2 25.3-25.3-25.3z" style={{ fill: '#ceecf4' }} />
                                                    </g>
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Path&gt;" className="s0" d="m183.2 38l16.2 16.2-16.2 16.2-16.2-16.2z" style={{ fill: '#ceecf4' }} />
                                                    </g>
                                                    <path id="&lt;Path&gt;" className="s0" d="m566 309v-6.7l-24.8-24.7-28.1 28.1 28.1 28.1z" style={{ fill: '#ceecf4' }} />
                                                    <path id="&lt;Path&gt;" className="s0" d="m117.1-60l-29 29 73.7 73.6 73.6-73.6-29-29z" style={{ fill: '#ceecf4' }} />
                                                </g>
                                            </g>
                                        </g>
                                        <g id="OBJECTS">
                                            <g id="&lt;Group&gt;">
                                                <g id="&lt;Group&gt;">
                                                    <path id="&lt;Path&gt;" className="s1" d="m566 215.8v-15.2l-7.7 7.7-71.2-71.2 71.2-71.2 7.7 7.6v-15.2l-7.7-7.6-86.4 86.4 86.4 86.4z" style={{ fill: 'url(#g1)' }} />
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Compound Path&gt;" fillRule="evenodd" className="s2" d="m495.1 176.8l63.5 63.4-63.5 63.4-63.5-63.4zm48.3 63.4l-48.3-48.2-48.3 48.2 48.3 48.3z" style={{ fill: 'url(#g2)' }} />
                                                    </g>
                                                    <path id="&lt;Path&gt;" className="s3" d="m292.3-5.3l-54.7-54.7h-15.2l54.7 54.7-55.5 55.4-55.5-55.4 54.7-54.7h-15.2l-54.7 54.7 70.7 70.6z" style={{ fill: 'url(#g3)' }} />
                                                    <path id="&lt;Path&gt;" className="s4" d="m566 22.1v-22.9l-114.1 114-149.4-149.2 24-24h-22.8l-24.1 24 172.3 172.1z" style={{ fill: 'url(#g4)' }} />
                                                    <path id="&lt;Path&gt;" className="s5" d="m350.1-25l-35-35h-11.4l35 35-58.6 58.5-58.6-58.5 35-35h-11.4l-35 35 70 69.9z" style={{ fill: 'url(#g5)' }} />
                                                    <path id="&lt;Compound Path&gt;" fillRule="evenodd" className="s6" d="m513.1 244.8l-60-60 60-59.9 52.9 52.8v14.2zm-50.9-59.9l50.9 50.8 50.9-50.8-50.9-50.8z" style={{ fill: 'url(#g6)' }} />
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Compound Path&gt;" fillRule="evenodd" className="s7" d="m527.7 240.5l32.2 32.2-32.2 32.2-32.3-32.2zm25.4 32.2l-25.4-25.3-25.3 25.3 25.3 25.3z" style={{ fill: 'url(#g7)' }} />
                                                    </g>
                                                    <g id="&lt;Group&gt;">
                                                        <path id="&lt;Compound Path&gt;" fillRule="evenodd" className="s8" d="m396.1 24.7l56.6 56.6-56.6 56.6-56.7-56.6zm45.1 56.6l-45.1-45-45.1 45 45.1 45.1z" style={{ fill: 'url(#g8)' }} />
                                                    </g>
                                                    <path id="&lt;Path&gt;" className="s9" d="m566 109.6v-11.5l-15 15-58.6-58.5 58.6-58.5 15 15v-11.4l-15-15-70 69.9 70 69.9z" style={{ fill: 'url(#g9)' }} />
                                                    <g id="&lt;Group&gt;">
                                                    </g>
                                                    <path id="&lt;Path&gt;" className="s10" d="m562.7-44.4l-15.6-15.6h-22.9l15.7 15.6-88 87.9-88-87.9 15.6-15.6h-22.8l-15.6 15.6 110.8 110.7z" style={{ fill: 'url(#g10)' }} />
                                                    <path id="&lt;Path&gt;" className="s11" d="m491.8-44.4l-15.6-15.6h-48.6l-15.7 15.6 40 39.9z" style={{ opacity: '0.1', fill: 'url(#g11)' }} />
                                                    <path id="&lt;Compound Path&gt;" fillRule="evenodd" className="s12" d="m162.2-60l37.2 37.2-42.9 42.9-42.9-42.9 37.2-37.2zm26.9 37.2l-32.7-32.7-32.6 32.7 32.6 32.6z" style={{ fill: 'url(#g12)' }} />
                                                </g>
                                            </g>
                                        </g>
                                    </svg>
                                </div>
                                <Card.Body className="card-body p-5 z-1 position-relative">
                                    <Row>
                                        <Col lg={4}>
                                            <div className="mx-auto mb-3">
                                                <Form.Control id="logo-img-file-input" type="file" className="logo-img-file-input d-none" />
                                                <Form.Label htmlFor="logo-img-file-input" className="d-block" tabIndex={0}>
                                                    <span className="overflow-hidden border border-dashed d-flex align-items-center justify-content-center rounded" style={{ height: '40px', width: '150px' }}>
                                                        <img src={logoDark} className="card-logo card-logo-image img-fluid" alt="logo dark" />
                                                    </span>
                                                </Form.Label>
                                            </div>

                                            <div className="mb-2">
                                                <Form.Control
                                                    type="text"
                                                    id="registrationNumber"
                                                    name="registration"
                                                    value={validation.values.registration || ""}
                                                    onBlur={validation.handleBlur}
                                                    onChange={validation.handleChange}
                                                    maxLength={12}
                                                    placeholder="Legal Registration No"
                                                    isInvalid={validation.errors.registration && validation.touched.registration ? true : false}
                                                />
                                                {validation.errors.registration && validation.touched.registration ? (
                                                    <Form.Control.Feedback type="invalid">{validation.errors.registration}</Form.Control.Feedback>
                                                ) : null}
                                            </div>
                                            <div className="mb-2">
                                                <Form.Control
                                                    type="email"
                                                    id="companyEmail"
                                                    name="email"
                                                    value={validation.values.email || ""}
                                                    onBlur={validation.handleBlur}
                                                    onChange={validation.handleChange}
                                                    placeholder="Email Address"
                                                    isInvalid={validation.errors.email && validation.touched.email ? true : false}
                                                />
                                                {validation.errors.email && validation.touched.email ? (
                                                    <Form.Control.Feedback type="invalid">{validation.errors.email}</Form.Control.Feedback>
                                                ) : null}
                                            </div>
                                            <div className="mb-2">
                                                <Form.Control
                                                    type="text"
                                                    id="companyWebsite"
                                                    name="website"
                                                    value={validation.values.website || ""}
                                                    onBlur={validation.handleBlur}
                                                    onChange={validation.handleChange}
                                                    placeholder="Website"
                                                    isInvalid={validation.errors.website && validation.touched.website ? true : false}
                                                />
                                                {validation.errors.website && validation.touched.website ? (
                                                    <Form.Control.Feedback type="invalid">{validation.errors.website}</Form.Control.Feedback>
                                                ) : null}
                                            </div>
                                            <div className="mb-2">
                                                <Form.Control
                                                    type="text"
                                                    data-plugin="cleave-phone"
                                                    id="compnayContactno"
                                                    name="contact"
                                                    value={validation.values.contact || ""}
                                                    onBlur={validation.handleBlur}
                                                    onChange={validation.handleChange}
                                                    placeholder="Contact No"
                                                    isInvalid={validation.errors.contact && validation.touched.contact ? true : false}
                                                />
                                                {validation.errors.contact && validation.touched.contact ? (
                                                    <Form.Control.Feedback type="invalid">{validation.errors.contact}</Form.Control.Feedback>
                                                ) : null}
                                            </div>
                                            <div>
                                                <Flatpickr
                                                    name="date"
                                                    id="date-field"
                                                    className="form-control"
                                                    placeholder="Create Date"
                                                    options={{
                                                        altInput: true,
                                                        altFormat: "d M, Y",
                                                        dateFormat: "d M, Y",
                                                    }}
                                                    value={validation.values.date || ""}
                                                />
                                                {validation.touched.date && validation.errors.date ? (
                                                    <Form.Control.Feedback type="invalid">{validation.errors.date}</Form.Control.Feedback>
                                                ) : null}
                                            </div>
                                        </Col>
                                    </Row>

                                    <div className="mt-4">
                                        <Row className="g-3">
                                            <Col lg={3} sm={6}>
                                                <div className="mb-3">
                                                    <Form.Label htmlFor="invoicenoInput">Invoice No</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        id="invoicenoInput"
                                                        name="invoiceId"
                                                        value={validation.values.invoiceId || ""}
                                                        onBlur={validation.handleBlur}
                                                        onChange={validation.handleChange}
                                                        placeholder="#TBS96005081"
                                                        isInvalid={validation.errors.invoiceId && validation.touched.invoiceId ? true : false}
                                                    />
                                                    {validation.errors.invoiceId && validation.touched.invoiceId ? (
                                                        <Form.Control.Feedback type="invalid">{validation.errors.invoiceId}</Form.Control.Feedback>
                                                    ) : null}
                                                </div>
                                            </Col>
                                            <Col lg={3} sm={6}>
                                                <div className="mb-3">
                                                    <Form.Label htmlFor="due-date-field">Date</Form.Label>
                                                    <Flatpickr
                                                        name="date"
                                                        id="date-field"
                                                        className="form-control"
                                                        placeholder="Select a date"
                                                        options={{
                                                            altInput: true,
                                                            altFormat: "d M, Y",
                                                            dateFormat: "d M, Y",
                                                        }}
                                                        value={validation.values.date || ""}
                                                    />
                                                    {validation.touched.date && validation.errors.date ? (
                                                        <Form.Control.Feedback type="invalid">{validation.errors.date}</Form.Control.Feedback>
                                                    ) : null}
                                                </div>
                                            </Col>
                                            <Col lg={3} sm={6}>
                                                <div className="mb-3">
                                                    <Form.Label htmlFor="choices-payment-status">Payment Status</Form.Label>
                                                    <Form.Select
                                                        name="status"
                                                        id="choices-payment-status"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={
                                                            validation.values.status || ""
                                                        }
                                                    >
                                                        {allstatus.map((item, key) => (
                                                            <React.Fragment key={key}>
                                                                {item.options.map((item, key) => (<option value={item.value} key={key}>{item.label}</option>))}
                                                            </React.Fragment>
                                                        ))}
                                                    </Form.Select>
                                                    {validation.touched.status &&
                                                        validation.errors.status ? (
                                                        <Form.Control.Feedback type="invalid">{validation.errors.status}</Form.Control.Feedback>
                                                    ) : null}
                                                </div>
                                            </Col>
                                            <Col lg={3} sm={6}>
                                                <div>
                                                    <Form.Label htmlFor="totalamountInput">Total Amount</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        id="totalamountInput"
                                                        placeholder="$0.00"
                                                        readOnly
                                                        value={"$" + ((subTotal + tax + charge) - dis).toFixed(2)}
                                                    />
                                                </div>
                                            </Col>
                                        </Row>

                                        <Row className='mt-3'>
                                            <Col lg={4} sm={6}>
                                                <div>
                                                    <div>
                                                        <Form.Label htmlFor="billingName" className="text-muted text-uppercase fw-semibold">Billing Address</Form.Label>
                                                    </div>
                                                    <div className="mb-2">
                                                        <Form.Control
                                                            type="text"
                                                            id="billingName"
                                                            name="name"
                                                            value={validation.values.name || ""}
                                                            onBlur={validation.handleBlur}
                                                            onChange={validation.handleChange}
                                                            placeholder="Full Name"
                                                            isInvalid={validation.errors.name && validation.touched.name ? true : false}
                                                        />
                                                        {validation.errors.name && validation.touched.name ? (
                                                            <Form.Control.Feedback type="invalid">{validation.errors.name}</Form.Control.Feedback>
                                                        ) : null}
                                                        <div className="invalid-feedback">
                                                            Please enter a full name
                                                        </div>
                                                    </div>
                                                    <div className="mb-2">
                                                        <Form.Control
                                                            as="textarea"
                                                            type="textarea"
                                                            id="billingAddress"
                                                            name="billing_address"
                                                            value={validation.values.billing_address || ""}
                                                            onBlur={validation.handleBlur}
                                                            onChange={validation.handleChange}
                                                            rows={3}
                                                            placeholder="Address"
                                                            isInvalid={validation.errors.billing_address && validation.touched.billing_address ? true : false}
                                                        />
                                                        {validation.errors.billing_address && validation.touched.billing_address ? (
                                                            <Form.Control.Feedback type="invalid">{validation.errors.billing_address}</Form.Control.Feedback>
                                                        ) : null}
                                                        <div className="invalid-feedback">
                                                            Please enter an address
                                                        </div>
                                                    </div>
                                                    <div className="mb-2">
                                                        <Form.Control
                                                            type="text"
                                                            data-plugin="cleave-phone"
                                                            id="billingPhoneno"
                                                            name="billing_phone"
                                                            value={validation.values.billing_phone || ""}
                                                            onBlur={validation.handleBlur}
                                                            onChange={validation.handleChange}
                                                            placeholder="(123)456-7890"
                                                            isInvalid={validation.errors.billing_phone && validation.touched.billing_phone ? true : false}
                                                        />
                                                        {validation.errors.billing_phone && validation.touched.billing_phone ? (
                                                            <Form.Control.Feedback type="invalid">{validation.errors.billing_phone}</Form.Control.Feedback>
                                                        ) : null}
                                                        <div className="invalid-feedback">
                                                            Please enter a phone number
                                                        </div>
                                                    </div>
                                                    <div className="mb-3">
                                                        <Form.Control
                                                            type="text"
                                                            id="billingTaxno"
                                                            name="billing_taxno"
                                                            value={validation.values.billing_taxno || ""}
                                                            onBlur={validation.handleBlur}
                                                            onChange={validation.handleChange}
                                                            placeholder="Tax Number"
                                                            isInvalid={validation.errors.billing_taxno && validation.touched.billing_taxno ? true : false}
                                                        />
                                                        {validation.errors.billing_taxno && validation.touched.billing_taxno ? (
                                                            <Form.Control.Feedback type="invalid">{validation.errors.billing_taxno}</Form.Control.Feedback>
                                                        ) : null}
                                                        <div className="invalid-feedback">
                                                            Please enter a tax number
                                                        </div>
                                                    </div>
                                                    <Form.Check type="checkbox" id="same" name="same" label="Will your Billing and Shipping address same?" />
                                                </div>
                                            </Col>

                                            <Col sm={6} className='ms-auto'>
                                                <Row>
                                                    <Col lg={8}>
                                                        <div>
                                                            <Form.Label htmlFor="shippingName" className="text-muted text-uppercase fw-semibold">Shipping Address</Form.Label>
                                                        </div>
                                                        <div className="mb-2">
                                                            <Form.Control
                                                                type="text"
                                                                id="shippingName"
                                                                name="shipping_name"
                                                                value={validation.values.shipping_name || ""}
                                                                onBlur={validation.handleBlur}
                                                                onChange={validation.handleChange}
                                                                placeholder="Full Name"
                                                                isInvalid={validation.errors.shipping_name && validation.touched.shipping_name ? true : false}
                                                            />
                                                            {validation.errors.shipping_name && validation.touched.shipping_name ? (
                                                                <Form.Control.Feedback type="invalid">{validation.errors.shipping_name}</Form.Control.Feedback>
                                                            ) : null}
                                                            <div className="invalid-feedback">
                                                                Please enter a full name
                                                            </div>
                                                        </div>
                                                        <div className="mb-2">
                                                            <Form.Control
                                                                as="textarea"
                                                                type="textarea"
                                                                id="shippingAddress"
                                                                rows={3}
                                                                name="shipping_address"
                                                                value={validation.values.shipping_address || ""}
                                                                onBlur={validation.handleBlur}
                                                                onChange={validation.handleChange}
                                                                placeholder="Address"
                                                                isInvalid={validation.errors.shipping_address && validation.touched.shipping_address ? true : false}
                                                            />
                                                            {validation.errors.shipping_address && validation.touched.shipping_address ? (
                                                                <Form.Control.Feedback type="invalid">{validation.errors.shipping_address}</Form.Control.Feedback>
                                                            ) : null}
                                                            <div className="invalid-feedback">
                                                                Please enter an address
                                                            </div>
                                                        </div>
                                                        <div className="mb-2">
                                                            <Form.Control
                                                                type="text"
                                                                data-plugin="cleave-phone"
                                                                id="shippingPhoneno"
                                                                name="shipping_phone"
                                                                value={validation.values.shipping_phone || ""}
                                                                onBlur={validation.handleBlur}
                                                                onChange={validation.handleChange}
                                                                placeholder="(123)456-7890"
                                                                isInvalid={validation.errors.shipping_phone && validation.touched.shipping_phone ? true : false}
                                                            />
                                                            {validation.errors.shipping_phone && validation.touched.shipping_phone ? (
                                                                <Form.Control.Feedback type="invalid">{validation.errors.shipping_phone}</Form.Control.Feedback>
                                                            ) : null}
                                                            <div className="invalid-feedback">
                                                                Please enter a phone number
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <Form.Control
                                                                type="text"
                                                                id="shippingTaxno"
                                                                placeholder="Tax Number"
                                                                name="shipping_taxno"
                                                                value={validation.values.shipping_taxno || ""}
                                                                onBlur={validation.handleBlur}
                                                                onChange={validation.handleChange}
                                                                isInvalid={validation.errors.shipping_taxno && validation.touched.shipping_taxno ? true : false}
                                                            />
                                                            {validation.errors.shipping_taxno && validation.touched.shipping_taxno ? (
                                                                <Form.Control.Feedback type="invalid">{validation.errors.shipping_taxno}</Form.Control.Feedback>
                                                            ) : null}
                                                            <div className="invalid-feedback">
                                                                Please enter a tax number
                                                            </div>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </Col>
                                        </Row>
                                    </div>

                                    <div className="table-responsive mt-4">
                                        <Table className="invoice-table table-borderless table-nowrap mb-0">
                                            <thead className="align-middle">
                                                <tr className="table-light">
                                                    <th scope="col" style={{ width: 50 }}>#</th>
                                                    <th scope="col">Product Details</th>
                                                    <th scope="col" style={{ width: '120px' }}>
                                                        <div className="d-flex currency-select input-light align-items-center">
                                                            Rate
                                                            <select className="border-0 bg-light" id="choices-payment-currency" onChange={(e: any) => setRateSign(e.target.value)}>
                                                                <option value="$">($)</option>
                                                                <option value="£">(£)</option>
                                                                <option value="₹">(₹)</option>
                                                                <option value="€">(€)</option>
                                                            </select>
                                                        </div>
                                                    </th>
                                                    <th scope="col" style={{ width: '120px' }}>Quantity</th>
                                                    <th scope="col" className="text-end" style={{ width: '150px' }}>Amount</th>
                                                    <th scope="col" className="text-end" style={{ width: '105px' }}></th>
                                                </tr>
                                            </thead>
                                            <tbody id="newlink">
                                                {productDetails.map((product: any, index: number) => (
                                                    <tr key={index} className="product-elem">
                                                        <td>{product.id}</td>
                                                        <td className="text-start">
                                                            <div className="mb-2">
                                                                <Form.Control
                                                                    type="text"
                                                                    placeholder="Product Name"
                                                                    name={`product_name-${product.id}`}
                                                                    value={product.product_name}
                                                                    onChange={(e) => handleFieldChange(index, "product_name", e.target.value)}
                                                                    onBlur={validation.handleBlur}
                                                                    isInvalid={validation.touched[`product_name-${product.id}`] && validation.errors[`product_name-${product.id}`]}
                                                                />
                                                                {validation.touched[`product_name-${product.id}`] && validation.errors[`product_name-${product.id}`] ? (
                                                                    <Form.Control.Feedback type="invalid">{validation.errors[`product_name-${product.id}`]}</Form.Control.Feedback>
                                                                ) : null}
                                                            </div>
                                                            <Form.Control as="textarea" id="productDetails-1" name="Product Details" rows={2} placeholder="Product Details" />
                                                        </td>
                                                        <td>
                                                            <Form.Control
                                                                type="number"
                                                                placeholder="0.00"
                                                                step="0.01"
                                                                name={`rate-${product.id}`}
                                                                value={product.rate}
                                                                onChange={(e) => handleFieldChange(index, 'rate', e.target.value)}
                                                                onBlur={validation.handleBlur}
                                                                isInvalid={validation.touched[`rate-${product.id}`] && validation.errors[`rate-${product.id}`]}
                                                            />
                                                            {validation.touched[`rate-${product.id}`] && validation.errors[`rate-${product.id}`] ? (
                                                                <Form.Control.Feedback type="invalid">{validation.errors[`rate-${product.id}`]}</Form.Control.Feedback>
                                                            ) : null}
                                                        </td>
                                                        <td>
                                                            <div className="input-step">
                                                                <Button type="button" bsPrefix='minus-btn' onClick={() => handleChangeCountChange(index, count > 0 ? (count - 1) : count)}>–</Button>
                                                                <Form.Control
                                                                    type="number"
                                                                    className="product-quantity"
                                                                    id="product-qty-1"
                                                                    name={`count-${product.id}`}
                                                                    value={`${product.count}`}
                                                                    readOnly
                                                                />
                                                                <Button type="button" bsPrefix='plus-btn' onClick={() => handleChangeCountChange(index, count + 1)}>+</Button>
                                                            </div>
                                                        </td>
                                                        <td className="text-end">
                                                            <div>
                                                                <Form.Control
                                                                    type="number"
                                                                    className="product-line-price"
                                                                    id="productPrice-1"
                                                                    placeholder={`${rateSign}0.00`}
                                                                    name={`amount-${product.id}`}
                                                                    value={product.amount}
                                                                    onChange={(e) => handleFieldChange(index, 'amount', e.target.value)}
                                                                    onBlur={validation.handleBlur}
                                                                    isInvalid={validation.touched[`amount-${product.id}`] && validation.errors[`amount-${product.id}`]}
                                                                />
                                                                {validation.touched[`amount-${product.id}`] && validation.errors[`amount-${product.id}`] ? (
                                                                    <Form.Control.Feedback type="invalid">{validation.errors[`amount-${product.id}`]}</Form.Control.Feedback>
                                                                ) : null}
                                                            </div>
                                                        </td>
                                                        <td className="product-removal">
                                                            <Button variant='danger' as="a" href='#!' onClick={() => handleDelete(product.id)}>Delete</Button>
                                                        </td>
                                                    </tr>
                                                )
                                                )}
                                            </tbody>
                                            <tbody>
                                                <tr id="newForm" style={{ display: 'none' }}>
                                                    <td className="d-none" colSpan={5}>
                                                        <p>Add New Form</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={5}>
                                                        <Link to="#!" id="add-item" className="btn btn-subtle-secondary fw-medium" onClick={handleProducts} ><i className="ri-add-fill me-1 align-bottom"></i> Add Item</Link>
                                                    </td>
                                                </tr>
                                                <tr className="border-top border-top-dashed mt-2">
                                                    <td colSpan={3}></td>
                                                    <td colSpan={2} className="p-0">
                                                        <Table className="table-borderless table-sm table-nowrap align-middle mb-0">
                                                            <tbody>
                                                                <tr>
                                                                    <th scope="row">Sub Total</th>
                                                                    <td style={{ width: '150px' }}>
                                                                        <Form.Control
                                                                            type="text"
                                                                            id="cart-subtotal"
                                                                            placeholder="$0.00"
                                                                            readOnly
                                                                            value={"$" + (subTotal).toFixed(2)}
                                                                        />
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th scope="row">Estimated Tax (18%)</th>
                                                                    <td>
                                                                        <Form.Control
                                                                            type="text"
                                                                            id="cart-tax"
                                                                            placeholder="$0.00"
                                                                            readOnly
                                                                            value={"$" + (tax).toFixed(2)}
                                                                        />
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th scope="row">Discount <small className="text-muted">(JUDIA30)</small></th>
                                                                    <td>
                                                                        <Form.Control
                                                                            type="text"
                                                                            id="cart-discount"
                                                                            placeholder="$0.00"
                                                                            readOnly
                                                                            value={"$" + (dis).toFixed(2)}
                                                                        />
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th scope="row">Shipping Charge</th>
                                                                    <td>
                                                                        <Form.Control
                                                                            type="text"
                                                                            id="cart-shipping"
                                                                            placeholder="$0.00"
                                                                            readOnly
                                                                            value={"$" + charge}
                                                                        />
                                                                    </td>
                                                                </tr>
                                                                <tr className="border-top border-top-dashed">
                                                                    <th scope="row">Total Amount</th>
                                                                    <td>
                                                                        <Form.Control
                                                                            type="text"
                                                                            id="cart-total"
                                                                            placeholder="$0.00"
                                                                            readOnly
                                                                            value={"$" + ((subTotal + tax + charge) - dis).toFixed(2)}
                                                                        />
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </Table>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </Table>
                                    </div>
                                    <Row className="mt-3">
                                        <Col lg={4}>
                                            <div className="mb-2">
                                                <Form.Label htmlFor="choices-payment-type" className="text-muted text-uppercase fw-semibold">Payment Details</Form.Label>
                                                <Select
                                                    value={ispaymentDetails}
                                                    onChange={handleispaymentDetails}
                                                    options={paymentdetails}
                                                    name="choices-single-default"
                                                    id="idStatus"
                                                    placeholder="Payment Method"
                                                />
                                            </div>
                                            <div className="mb-2">
                                                <Form.Control type="text" id="cardholderName" placeholder="Card Holder Name" />
                                            </div>
                                            <div className="mb-2">
                                                <Form.Control type="text" id="cardNumber" placeholder="xxxx xxxx xxxx xxxx" />
                                            </div>
                                            <div>
                                                <Form.Control type="text" id="amountTotalPay" placeholder="$0.00" readOnly />
                                            </div>
                                        </Col>
                                    </Row>

                                    <div className="mt-4 mb-4">
                                        <Form.Label htmlFor="exampleFormControlTextarea1" className="text-muted text-uppercase fw-semibold">NOTES</Form.Label>
                                        <Form.Control className="alert alert-danger" as="textarea" id="exampleFormControlTextarea1" placeholder="Notes" rows={2} required defaultValue="All accounts are to be paid within 7 days from receipt of invoice. To be paid by cheque or credit card or direct payment online. If account is not paid within 7 days the credits details supplied as confirmation of work undertaken will be charged the agreed quoted fee noted above." />
                                    </div>
                                    <div>
                                        <div className="pt-2">
                                            <Form.Control type="text" id="successMsg" placeholder="Enter Postal Code" defaultValue="Congratulations on your recent purchase! It has been our pleasure to serve you, and we hope we see you again soon." required />
                                        </div>
                                        <div className="invoice-signature text-center float-end">
                                            <div className="mb-3 mt-4">
                                                <input id="sign-img-file-input" type="file" className="sign-img-file-input d-none" />
                                                <label htmlFor="sign-img-file-input" className="d-block" tabIndex={0}>
                                                    <span className="overflow-hidden mx-auto border border-dashed d-flex align-items-center justify-content-center rounded" style={{ height: '40px', width: '150px' }}>
                                                        <img src={signatureImage} className="card-logo card-sign-image img-fluid" alt="logo light" />
                                                    </span>
                                                </label>
                                            </div>
                                            <h6 className="mb-0 mt-3">Authorized Sign</h6>
                                        </div>
                                    </div>
                                </Card.Body>
                            </Card>
                            <div className="hstack gap-2 flex-wrap justify-content-end d-print-none my-4">
                                <Button type="submit" className="btn btn-success"><i className="ri-printer-line align-bottom me-1"></i> Save</Button>
                                <Link to="#" className="btn btn-primary"><i className="ri-download-2-line align-bottom me-1"></i> Download Invoice</Link>
                                <Link to="#" className="btn btn-danger"><i className="ri-send-plane-fill align-bottom me-1"></i> Send Invoice</Link>
                            </div>
                        </Form>
                    </Col>

                </Row>

            </Container >
        </React.Fragment >
    )
}

export default CreateInvoice