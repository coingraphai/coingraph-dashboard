import React from 'react'
import { useDispatch } from 'react-redux';
import { updateFileManage as onUpdateFileManage, addFileManage as onAddFileManage } from "slices/thunk";
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { useFormik } from 'formik';
import * as Yup from "yup";
import Flatpickr from 'react-flatpickr'
import moment from 'moment';


interface modal {
    show: boolean,
    isEdit: boolean,
    edit: any,
    handleClose: () => void,
    handleShow: () => void
}

const AddFileManager = ({ isEdit, show, handleClose, edit, handleShow }: modal) => {

    const dispatch = useDispatch<any>();

    const formik: any = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: true,

        initialValues: {
            id: (edit && edit?.id) || '',
            name: (edit && edit?.name) || '',
            items: (edit && edit?.items) || '',
            sizeData: (edit && edit?.sizeData) || '',
            date: (edit && edit?.date) || '',
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Please Enter Your Document Name"),
            items: Yup.number().required("Please Enter Items Number"),
            sizeData: Yup.number().required("Please Enter Your Document size"),
            date: Yup.string().required("Please Enter Your Last Modified Date "),
        }),
        onSubmit: (values: any) => {
            if (isEdit) {
                const updateOrder = {
                    id: values?.id,
                    name: values?.name,
                    items: values?.items,
                    sizeData: values?.sizeData,
                    date: values?.date,
                }
                dispatch(onUpdateFileManage(updateOrder))
                formik.resetForm();
            } else {
                const NewOrder = {
                    id: (Math.floor(Math.random() * (30 - 20)) + 20),
                    name: values['name'],
                    type: (Math.floor(Math.random() * (30 - 20)) + 20) / 2 ? "bi-filetype-psd" : "sucbi-filetype-mp4cess",
                    items: values['items'],
                    sizeData: values['sizeData'],
                    date: values['date'],
                }
                dispatch(onAddFileManage(NewOrder))
                formik.resetForm();
            }

            if (values === null) {
                handleShow()
            } else {
                handleClose()
            }
        }
    });

    return (
        <React.Fragment>
            <Modal show={show} onHide={handleClose} centered>
                <Modal.Header className="bg-light p-3" closeButton>
                    <Modal.Title id="exampleModalLabel">{!!isEdit ? "Edit Order" : "Add Order"} </Modal.Title>
                </Modal.Header>
                <Form className="tablelist-form" onSubmit={formik.handleSubmit} autoComplete='off'>
                    <Modal.Body>
                        <Row>
                            <Col lg={12}>
                                <div className="mb-3">
                                    <Form.Label htmlFor="shopName-input">Document Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        id="name"
                                        placeholder="Enter shop name"
                                        name="name"
                                        value={formik.values.name || ''}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        isInvalid={!!formik.errors.name}
                                    />
                                    {formik.errors.name && formik.touched.name ? (
                                        <Form.Control.Feedback type="invalid"> {formik.errors.name} </Form.Control.Feedback>
                                    ) : null}
                                </div>
                            </Col>
                        </Row>
                        <Row>
                            <Col lg={6}>
                                <div className="mb-3">
                                    <Form.Label htmlFor="shopName-input">Items</Form.Label>
                                    <Form.Control
                                        type="text"
                                        id="items"
                                        placeholder="Enter items"
                                        name="items"
                                        value={formik.values.items || ''}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        isInvalid={!!formik.errors.items}
                                    />
                                    {formik.errors.items && formik.touched.items ? (
                                        <Form.Control.Feedback type="invalid"> {formik.errors.items} </Form.Control.Feedback>
                                    ) : null}
                                </div>
                            </Col>
                            <Col lg={6}>
                                <div className="mb-3">
                                    <Form.Label htmlFor="shopName-input">Size</Form.Label>
                                    <Form.Control
                                        type="text"
                                        id="size"
                                        placeholder="Enter Document size"
                                        name="sizeData"
                                        value={formik.values.sizeData || ''}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        isInvalid={!!formik.errors.sizeData}
                                    />
                                    {formik.errors.sizeData && formik.touched.sizeData ? (
                                        <Form.Control.Feedback type="invalid"> {formik.errors.sizeData} </Form.Control.Feedback>
                                    ) : null}
                                </div>
                            </Col>
                        </Row>

                        <Row>
                            <Col lg={12}>
                                <div className="mb-3">
                                    <Form.Label htmlFor="date-field">Modified Date</Form.Label>
                                    <Flatpickr
                                        className="form-control"
                                        id="date"
                                        name="date"
                                        placeholder="Select date"
                                        options={{
                                            mode: "single",
                                            dateFormat: 'd M, Y',
                                        }}
                                        value={formik.values.date || ''}
                                        onChange={(date: any) => formik.setFieldValue("date", moment(date[0]).format("DD MMM ,YYYY"))}
                                    />
                                    {formik.errors.date && formik.touched.date ? (
                                        <Form.Control.Feedback type="invalid" className='d-block'>{formik.errors.date}</Form.Control.Feedback>
                                    ) : null}
                                </div>
                            </Col>
                        </Row>

                    </Modal.Body>
                    <Modal.Footer>
                        <div className="hstack gap-2 justify-content-end">
                            <Button variant="light" onClick={handleClose}> Close </Button>
                            <Button variant="success" type="submit"> {!!isEdit ? "Update" : "Add"} </Button>
                        </div>
                    </Modal.Footer>
                </Form>
            </Modal>
        </React.Fragment>
    )
}

export default AddFileManager