import BreadCrumb from 'Common/BreadCrumb'
import React, { useEffect, useState } from 'react'
import { Alert, Badge, Card, Col, Container, Row, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import signatureImage from "assets/images/invoice-signature.svg"
import logoDark from "assets/images/logo-dark.png"
import withRouter from 'Common/withRouter'
import { useDispatch, useSelector } from 'react-redux'
import { createSelector } from 'reselect'
import { getInvoiceTabledata as onGetInvoiceTable } from 'slices/thunk'
interface billing_address {
    full_name: string;
    address: string;
    phone: string;
    tax: string;
};
interface products {
    product_name: string;
    product_details: string;
    rates: number;
    quantity: number;
    amount: number;
}
interface payment_details {
    payment_method: string;
    card_holder_name: string;
    card_number: string;
    total_amount: number;
}
interface company_details {
    legal_registration_no: string;
    email: string;
    website: string;
    contact_no: string;
}
interface order_summary {
    sub_total: number;
    estimated_tex: number;
    discount: number;
    shipping_charge: number;
    total_amount: number;
}
interface Invoice {
    id: number;
    invoiceno: string;
    logo_img: string;
    customer: string;
    email: string;
    createDate: string;
    dueDate: string;
    amount: number;
    status: string;
    color: string;
    billing_address: billing_address;
    shipping_address: billing_address;
    products: products[];
    payment_details: payment_details;
    company_details: company_details;
    order_summary: order_summary;
    notes: string;
    sign_img: string;
};
// props type
interface RouterLocation {
    pathname: string;
    search: string;
    hash: string;
    state: null | Record<string, unknown>;
    key: string;
};
interface RouterParams {
    id: string;
};
interface RouterData {
    router: {
        location: RouterLocation;
        params: RouterParams;
    };
};

const InvoiceOverview = (props: RouterData) => {

    const dispatch = useDispatch<any>();
    const id = props.router.params.id || '1';
    const [invoiceOverView, setInvoiceOverView] = useState<Invoice[]>();
    const [tax, setTax] = useState<number>(0);
    const [dic, setDic] = useState<number>(0);
    const [charge, setCharge] = useState<number>(0);

    const getStatus = (status: string) => {
        switch (status) {
            case "Paid":
                return <Badge bg='success-subtle' text='success'>{status}</Badge>
            case "Refund":
                return <Badge bg='danger-subtle' text='danger'>{status}</Badge>
            case "Unpaid":
                return <Badge bg='danger-subtle' text='danger'>{status}</Badge>
            case "Pending":
                return <Badge bg='warning-subtle' text='warning'>{status}</Badge>
            default:
                return <Badge bg='primary-subtle' text='primary'>{status}</Badge>
        }
    }

    const selectInvoiceOverview = createSelector(
        (state: any) => state.Invoice,
        (state) => ({
            invoicetableList: state.invoicetableList,
        })
    );

    const { invoicetableList } = useSelector(selectInvoiceOverview);

    useEffect(() => {
        dispatch(onGetInvoiceTable())
    }, [dispatch]);

    useEffect(() => {
        setInvoiceOverView(invoicetableList.filter((data: Invoice) => data.id.toString() === id.toString()))
    }, [invoicetableList, id])

    const invoiceData = invoiceOverView !== undefined ? invoiceOverView[0] : invoicetableList;
    const registration = invoiceData?.company_details?.legal_registration_no;
    const email = invoiceData?.company_details?.email;
    const website = invoiceData?.company_details?.website;
    const contact_no = invoiceData?.company_details?.contact_no;
    const invoiceno = invoiceData?.company_details?.invoiceno;
    const createDate = invoiceData?.createDate;
    const dueDate = invoiceData?.dueDate;
    const status = getStatus(invoiceData?.status);
    // payment method
    const total_amount = invoiceData?.payment_details?.total_amount;
    const paymentMethod = invoiceData?.payment_details?.payment_method;
    const cardHolder = invoiceData?.payment_details?.card_holder_name;
    const cardNumber = invoiceData?.payment_details?.card_number.slice(-4);
    // billing address
    const billingName = invoiceData?.billing_address?.full_name;
    const billingphone = invoiceData?.billing_address?.phone;
    const billingaddress = invoiceData?.billing_address?.address;
    const billingtax = invoiceData?.billing_address?.tax;
    // shipping address
    const shippingName = invoiceData?.shipping_address?.full_name;
    const shippingaddress = invoiceData?.shipping_address?.address;
    const shippingphone = invoiceData?.shipping_address?.phone;

    // Product Details
    let subTotal = 0;
    const assignd = (invoiceData?.products || []).map((i: products) => i.amount);
    for (let i = 0; i < assignd.length; i++) {
        subTotal += assignd[i];
    }

    useEffect(() => {
        setDic(0.25 * subTotal);
        setTax(0.125 * subTotal);
        if (subTotal !== 0) {
            setCharge(65);
        } else {
            setCharge(0)
        }
    }, [subTotal])

    document.title = "Invoice Overview | Judia - Admin & Dashboard Template"

    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb iscustombreadcrumb={true} title='Invoice Overview' pageTitle='Invoice' isAppOne={true} isInvoiceOverview={true} />

                <Row className="justify-content-center">
                    <Col xxl={9}>
                        <Card className="overflow-hidden" id="invoice">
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
                            <Card.Body className="p-4 p-lg-5 z-1 position-relative">
                                <div>
                                    <img src={logoDark} className="card-logo-dark" alt="logo dark" height="28" />
                                    {/* <img src={logoLight} className="card-logo-light" alt="logo light" height="28" /> */}
                                    <h6 className='mt-4'><span className="text-muted fw-normal">Legal Registration No:</span> <span id="legal-register-no">{registration}</span></h6>
                                    <h6><span className="text-muted fw-normal">Email:</span> <span id="email">{email}</span></h6>
                                    <h6><span className="text-muted fw-normal">Website:</span> <Link to="https://themesbrand.com/" className="link-primary" target="_blank" id="website">{website}</Link></h6>
                                    <h6 className="mb-0"><span className="text-muted fw-normal">Contact No: </span><span id="contact-no"> {contact_no}</span></h6>
                                </div>
                                <div className="mt-5">
                                    <Row className="g-3">
                                        <Col lg sm={6}>
                                            <p className="text-muted mb-2 text-uppercase">Invoice No :</p>
                                            <h5 className="fs-md mb-0">#TBS<span id="invoice-no">{invoiceno}</span></h5>
                                        </Col>
                                        <Col lg sm={6}>
                                            <p className="text-muted mb-2 text-uppercase">Date :</p>
                                            <h5 className="fs-md mb-0"><span id="invoice-date">{createDate}</span></h5>
                                        </Col>
                                        <Col lg sm={6}>
                                            <p className="text-muted mb-2 text-uppercase">Due Date :</p>
                                            <h5 className="fs-md mb-0"><span id="invoice-due-date">{dueDate}</span></h5>
                                        </Col>
                                        <Col lg sm={6}>
                                            <p className="text-muted mb-2 text-uppercase">Payment Status</p>{status}
                                            {/* <Badge className="fs-xxs" id="payment-status">{status}</Badge> */}

                                        </Col>
                                        <Col lg sm={6}>
                                            <p className="text-muted mb-2 text-uppercase">Total Amount :</p>
                                            <h5 className="fs-md mb-0">$<span id="total-amount">{total_amount}</span></h5>
                                        </Col>
                                    </Row>

                                    <div className="mt-4 pt-2">
                                        <Row className='g-3'>
                                            <Col lg={6}>
                                                <p className="text-muted text-uppercase">Billing Address</p>
                                                <h6 className="fs-md" id="billing-name">{billingName}</h6>
                                                <p className="text-muted mb-1" id="billing-address-line-1">{billingaddress}</p>
                                                <p className="text-muted mb-1"><span>Phone: +</span><span id="billing-phone-no">{billingphone}</span></p>
                                                <p className="text-muted mb-0"><span>Tax: </span><span id="billing-tax-no">{billingtax}</span></p>
                                            </Col>

                                            <Col lg={6}>
                                                <p className="text-muted text-uppercase">Shipping Address</p>
                                                <h6 className="fs-md" id="shipping-name">{shippingName}</h6>
                                                <p className="text-muted mb-1" id="shipping-address-line-1">{shippingaddress}</p>
                                                <p className="text-muted mb-1"><span>Phone: +</span><span id="shipping-phone-no">{shippingphone}</span></p>
                                            </Col>
                                        </Row>
                                    </div>
                                </div>
                                <div className="table-responsive mt-4">
                                    <Table className="table-borderless text-center table-nowrap align-middle mb-0">
                                        <thead>
                                            <tr className="table-light">
                                                <th scope="col" style={{ width: '50px' }}>#</th>
                                                <th scope="col">Product Details</th>
                                                <th scope="col">Rate</th>
                                                <th scope="col">Quantity</th>
                                                <th scope="col" className="text-end">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody id="products-list">
                                            {
                                                invoiceData?.products && (invoiceData?.products || []).map((item: products, key: number) => (
                                                    <tr key={key}>
                                                        <th scope="row">0{key + 1}</th>
                                                        <td className="text-start">
                                                            <span className="fw-medium">{item.product_name}</span>
                                                            <p className="text-muted mb-0">{item.product_details}</p>
                                                        </td>
                                                        <td>${item.rates}</td>
                                                        <td>0{item.quantity}</td>
                                                        <td className="text-end">${item.amount}</td>
                                                    </tr>
                                                )
                                                )
                                            }
                                        </tbody>
                                    </Table>
                                </div>
                                <div className="border-top border-top-dashed mt-2" id="products-list-total">
                                    <Table className="table-borderless table-nowrap align-middle mb-0 ms-auto" style={{ width: '250px' }}>
                                        <tbody>
                                            <tr>
                                                <td>Sub Total</td>
                                                <td className="text-end">${subTotal.toFixed(2)}</td>
                                            </tr>
                                            <tr>
                                                <td>Estimated Tax <small className="text-muted">(18%)</small></td>
                                                <td className="text-end">${tax.toFixed(2)}</td>
                                            </tr>
                                            <tr>
                                                <td>Discount <small className="text-muted">(JUDIA30)</small></td>
                                                <td className="text-end">-${dic.toFixed(2)}</td>
                                            </tr>
                                            <tr>
                                                <td>Shipping Charge</td>
                                                <td className="text-end">${charge.toFixed(2)}</td>
                                            </tr>
                                            <tr className="border-top border-top-dashed fs-15">
                                                <th scope="row">Total Amount</th>
                                                <th className="text-end">${((subTotal + charge + tax) - dic).toFixed(2)}</th>
                                            </tr>
                                        </tbody>
                                    </Table>
                                </div>
                                <div className="mt-3">
                                    <h6 className="text-muted text-uppercase fw-semibold mb-3">Payment Details:</h6>
                                    <p className="text-muted mb-1">Payment Method: <span className="fw-medium" id="payment-method">{paymentMethod}</span></p>
                                    <p className="text-muted mb-1">Card Holder: <span className="fw-medium" id="card-holder-name">{cardHolder}</span></p>
                                    <p className="text-muted mb-1">Card Number: <span className="fw-medium" id="card-number">xxx xxxx xxxx {cardNumber}</span></p>
                                    <p className="text-muted mb-0">Total Amount: <span className="fw-medium">$</span><span id="card-total-amount">{total_amount}</span></p>
                                </div>
                                <div className="mt-4 mb-4">
                                    <Alert variant="danger" className="mb-0">
                                        <span className="fw-semibold">NOTES:</span>
                                        <span id="note"> All accounts are to be paid within 7 days from receipt of invoice. To be paid by cheque or
                                            credit card or direct payment online. If account is not paid within 7
                                            days the credits details supplied as confirmation of work undertaken
                                            will be charged the agreed quoted fee noted above.
                                        </span>
                                    </Alert>
                                </div>
                                <div>
                                    <p className="mb-4 pb-2"><b>Congratulations on your recent purchase!</b> It has been our pleasure to serve you, and we hope we see you again soon.</p>

                                    <div className="invoice-signature text-center float-end">
                                        <img src={signatureImage} alt="" id="sign-img" height="30" />
                                        <h6 className="mb-0 mt-3">Authorized Sign</h6>
                                    </div>
                                </div>
                            </Card.Body>

                        </Card>
                    </Col>

                </Row>


            </Container>
        </React.Fragment >
    )
}

export default withRouter(InvoiceOverview);