import { useFormik } from 'formik';
import React from 'react'
import { useDispatch } from 'react-redux';

import * as Yup from "yup";

import { updateInvoiceTabledata as onUpdateInvoiceTable } from 'slices/thunk';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import moment from 'moment';
import FlatPickr from 'react-flatpickr'

interface invoiceeditProps {
    isShow: any,
    handleClose: any,
    edit: any
}

const EditInvoice = ({ isShow, handleClose, edit }: invoiceeditProps) => {

    const dispatch = useDispatch<any>();

    const formik: any = useFormik({

        enableReinitialize: true,

        initialValues: {
            id: (edit && edit.id) || '',
            invoiceno: (edit && edit.invoiceno) || '',
            customer: (edit && edit.customer) || '',
            email: (edit && edit.email) || '',
            createDate: (edit && edit.createDate) || '',
            dueDate: (edit && edit.dueDate) || '',
            amount: (edit && edit.amount) || '',
            status: (edit && edit.status) || ''
        },
        validationSchema: Yup.object({
            invoiceno: Yup.string().required("Please Enter Your Id"),
            customer: Yup.string().required("Please Enter Your Name"),
            email: Yup.string().email().matches(/^(?!.*@[^,]*,)/).required("Please Enter Your Email"),
            createDate: Yup.string().required("Please Enter Your Create Date"),
            dueDate: Yup.string().required("Please Enter Your Due Date"),
            status: Yup.string().required("Please Enter Your status"),
            amount: Yup.number().required("Please Enter Your Location"),
        }),

        onSubmit: (values: any) => {
            let newid = values.id;
            const updateinvoice = {
                id: newid,
                invoiceno: `243019${newid}`,
                customer: values.customer,
                email: values.email,
                createDate: values.createDate,
                dueDate: values.dueDate,
                status: values.status,
                amount: values.amount
            }
            dispatch(onUpdateInvoiceTable(updateinvoice));
            formik.resetForm();
        }

    })

    
    return (
        <React.Fragment>
            <Modal show={isShow} onHide={handleClose} id="#incoiceModal">
                <Modal.Header closeButton className="bg-soft-info p-3">
                    <Modal.Title as="h5">Edit Inoice</Modal.Title>
                </Modal.Header>
                <Form autoComplete="off" onSubmit={formik.handleSubmit}>
                    <Modal.Body>
                        <div className="mb-3">
                            <Form.Label htmlFor="Customer-Name-input">Customer Name<span className="text-danger">*</span></Form.Label>
                            <Form.Control
                                type="text"
                                id="Customer-Name-input"
                                name="customer"
                                placeholder="Enter customer Name"
                                value={formik.values.customer || ''}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                isInvalid={!!formik.errors.customer}
                            />
                            {formik.errors.customer && formik.touched.customer ? (
                                <Form.Control.Feedback type="invalid">{formik.errors.customer}</Form.Control.Feedback>
                            ) : null}
                        </div>
                        <div className="mb-3">
                            <Form.Label htmlFor="Email-input">Email<span className="text-danger">*</span></Form.Label>
                            <Form.Control
                                type="text"
                                id="Email-input"
                                name="email"
                                placeholder="Enter Your email"
                                value={formik.values.email || ''}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                isInvalid={!!formik.errors.email}
                            />
                            {formik.errors.email && formik.touched.email ? (
                                <Form.Control.Feedback type="invalid">{formik.errors.email}</Form.Control.Feedback>
                            ) : null}
                        </div>
                        <Row>
                            <Col lg={12}>
                                <div className="mb-3">
                                    <Form.Label htmlFor="Customer-Id-input">Your Id<span className="text-danger">*</span></Form.Label>
                                    <Form.Control
                                        type="text"
                                        id="Customer-Id-input"
                                        name="invoiceno"
                                        placeholder="Enter Your Id"
                                        value={formik.values.invoiceno || ''}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        isInvalid={!!formik.errors.invoiceno}
                                    />
                                    {formik.errors.invoiceno && formik.touched.invoiceno ? (
                                        <Form.Control.Feedback type="invalid">{formik.errors.invoiceno}</Form.Control.Feedback>
                                    ) : null}
                                </div>
                            </Col>
                        </Row>
                        <Row>
                            <Col lg={6}>
                                <div className="mb-3">
                                    <Form.Label htmlFor="create-date-input" >Create Date<span className="text-danger">*</span></Form.Label>
                                    <FlatPickr
                                        className="form-control"
                                        id="create-date-input"
                                        name="createDate"
                                        placeholder="Select date"
                                        options={{
                                            mode: "single",
                                            dateFormat: 'd M, Y',
                                        }}
                                        onChange={(createDate: any) => formik.setFieldValue("createDate", moment(createDate[0]).format("DD MMMM ,YYYY"))}
                                        value={formik.values.createDate || ''}
                                    />
                                    {formik.errors.createDate && formik.touched.createDate ? (
                                        <Form.Control.Feedback type="invalid">{formik.errors.createDate}</Form.Control.Feedback>
                                    ) : null}
                                </div>
                            </Col>
                            <Col lg={6}>
                                <div className="mb-3">
                                    <Form.Label htmlFor="due-date-input" >Due Date<span className="text-danger">*</span></Form.Label>
                                    <FlatPickr
                                        className="form-control"
                                        id="create-date-input"
                                        name="dueDate"
                                        placeholder="Select date"
                                        options={{
                                            mode: "single",
                                            dateFormat: 'd M, Y',
                                        }}
                                        onChange={(dueDate: any) => formik.setFieldValue("dueDate", moment(dueDate[0]).format("DD MMMM ,YYYY"))}
                                        value={formik.values.dueDate || ''}
                                    />
                                    {formik.errors.dueDate && formik.touched.dueDate ? (
                                        <Form.Control.Feedback type="invalid">{formik.errors.dueDate}</Form.Control.Feedback>
                                    ) : null}
                                </div>
                            </Col>
                            <Col lg={6}>
                                <div className="mb-3">
                                    <Form.Label htmlFor="Amount-input" >Amount<span className="text-danger">*</span></Form.Label>
                                    <Form.Control
                                        type="number"
                                        id="Amount-input"
                                        name="amount"
                                        placeholder="Enter Your Amount"
                                        value={formik.values.amount || ''}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        isInvalid={!!formik.errors.amount}
                                    />
                                    {formik.errors.amount && formik.touched.amount ? (
                                        <Form.Control.Feedback type="invalid">{formik.errors.amount}</Form.Control.Feedback>
                                    ) : null}
                                </div>
                            </Col>
                            <Col lg={6}>
                                <div className="mb-3">
                                    <Form.Label htmlFor="Status-input" >Status<span className="text-danger">*</span></Form.Label>
                                    <Form.Select
                                        id="Amount-input"
                                        name="status"
                                        value={formik.values.status || ''}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        isInvalid={!!formik.errors.status}
                                    >
                                        <option>select Status</option>
                                        <option value="Paid">Paid</option>
                                        <option value="Unpaid">Unpaid</option>
                                        <option value="Refund">Refund</option>
                                        <option value="Pending">Pending</option>
                                    </Form.Select>
                                    {formik.errors.status && formik.touched.status ? (
                                        <Form.Control.Feedback type="invalid">{formik.errors.status}</Form.Control.Feedback>
                                    ) : null}
                                </div>
                            </Col>
                        </Row>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" className="btn btn-ghost-danger" onClick={handleClose}><i className="bi bi-x-lg align-baseline me-1"></i> Close </Button>
                        <Button type="submit" variant="primary" id="add-btn" onClick={handleClose}>Update</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </React.Fragment>
    )
}

export default EditInvoice