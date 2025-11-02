import React, { useEffect, useRef, useState } from 'react'
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';

import { CKEditor } from '@ckeditor/ckeditor5-react'
import ClassicEditor from '@ckeditor/ckeditor5-build-classic'
import { useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import FlatPickr from 'react-flatpickr'
import * as Yup from "yup";
import { addNotes as onAddNotes, updateNotes as onUpdateNotes } from "slices/thunk";
import moment from 'moment';

import dummy from "assets/images/users/user-dummy-img.jpg"

interface noteprop {
    handleModalClose: any,
    showModal: any,
    isEdit: any,
    edit: any,
    handleShow: any,
    handleClose: any;
}

const NotesModal = ({ handleModalClose, showModal, isEdit, edit, handleShow, handleClose }: noteprop) => {
    //ck editor
    const editorRef = useRef<any>();

    // Function to handle editor data changes
    const handleEditorChange = (event: any, editor: any) => {
        const data = editor.getData();
        const textContent = new DOMParser().parseFromString(data, 'text/html').body.textContent;
        formik.setFieldValue('description', textContent);
    };

    // image
    const [selectedImage, setSelectedImage] = useState<any>();

    const handleImageChange = (event: any) => {
        const file = event.target.files[0];
        const reader = new FileReader();
        reader.onload = (e: any) => {
            formik.setFieldValue('picture', e.target.result);
            setSelectedImage(e.target.result);
        };
        reader.readAsDataURL(file);
    };


    const dispatch = useDispatch<any>();

    const formik: any = useFormik({
        enableReinitialize: true,
        initialValues: {
            id: (edit && edit.id) || '',
            title: (edit && edit.title) || '',
            category: (edit && edit.category) || '',
            name: (edit && edit.name) || '',
            date: (edit && edit.date) || '',
            picture: (edit && edit.picture) || '',
            description: (edit && edit.description) || ''
        },

        validationSchema: Yup.object({
            title: Yup.string().required("Please Enter Title"),
            name: Yup.string().required("Please Enter Your Name"),
            category: Yup.string().required("Please Enter Category"),
            date: Yup.string().required("Please Enter Date"),
            picture: Yup.string().required("Please Enter Image"),
            description: Yup.string().required("Please Enter Description")
        }),
        onSubmit: (values: any) => {

            if (isEdit) {
                const UpdateCustomer = {
                    id: values.id,
                    title: values.title,
                    category: values.category,
                    name: values.name,
                    date: values.date,
                    picture: values.picture,
                    description: values.description
                }
                dispatch(onUpdateNotes(UpdateCustomer));
                formik.resetForm();
            } else {
                const newCustomer = {
                    id: (Math.floor(Math.random() * (30 - 20)) + 20),
                    picture: values['picture'],
                    title: values['title'],
                    name: values['name'],
                    date: values['date'],
                    category: values['category'],
                    description: values['description']
                }
                dispatch(onAddNotes(newCustomer));
                formik.resetForm();
            }

            if (values === null) {
                handleShow();
            } else {
                handleClose();
            }

        }
    });


    useEffect(() => {
        setSelectedImage('');
    }, [handleClose])

    useEffect(() => {
        setSelectedImage(edit?.picture);
    }, [edit])

    return (
        <React.Fragment>
            <Modal show={showModal} onHide={handleModalClose} id="addNewNote" aria-labelledby="addNewNoteLabel" className="modal-lg">
                <Modal.Header closeButton>
                    <Modal.Title as="h1" className="fs-5" id="addNewNoteLabel">
                        {!!isEdit ? "Edit Note" : "Create Note"}
                    </Modal.Title>
                </Modal.Header>
                <Form autoComplete="off" className="create-form" onSubmit={(e: any) => {
                    e.preventDefault();
                    formik.handleSubmit();
                    return false;
                }}>
                    <Modal.Body>
                        <Form.Group controlId="id-field">
                            <Form.Control type="hidden" />
                        </Form.Group>

                        <div id="alert-error-msg" className="d-none alert alert-danger py-2"></div>

                        <Form.Group className="text-center mb-3">
                            <div className="position-relative d-inline-block">
                                <div className="position-absolute bottom-0 end-0">
                                    <Form.Label htmlFor="customer-image-input" className="mb-0" data-bs-toggle="tooltip" data-bs-placement="right" title="Select Image">
                                        <div className="avatar-xs cursor-pointer">
                                            <div className="avatar-title bg-light border rounded-circle text-muted">
                                                <i className="ri-image-fill"></i>
                                            </div>
                                        </div>
                                    </Form.Label>
                                    <Form.Control name="picture" className="form-control d-none" value="" id="customer-image-input" type="file" accept="image/png, image/gif, image/jpeg" onChange={handleImageChange} />
                                </div>
                                <div className="avatar-lg p-1">
                                    <div className="avatar-title bg-light rounded-circle">
                                        <img src={selectedImage || dummy} alt="" id="customer-img" className="avatar-md rounded-circle object-cover" />
                                    </div>
                                </div>

                            </div>
                            {formik.errors.picture && formik.touched.picture ? (
                                <Form.Control.Feedback type="invalid" className='d-block'> {formik.errors.picture} </Form.Control.Feedback>
                            ) : null}
                        </Form.Group>

                        <Form.Group className='mb-3'>
                            <Form.Label htmlFor="noteTitle-field">Note title</Form.Label>
                            <Form.Control
                                type="text"
                                id="noteTitle-field"
                                className="form-control"
                                placeholder="Enter note title"
                                name='title'
                                value={formik.values.title || ''}
                                onChange={formik.handleChange}
                                isInvalid={!!formik.errors.title}
                            />
                            {formik.errors.title && formik.touched.title ? (
                                <Form.Control.Feedback type="invalid">{formik.errors.title}</Form.Control.Feedback>
                            ) : null}
                        </Form.Group>
                        <Row>
                            <Col lg={6}>
                                <Form.Group >
                                    <Form.Label htmlFor="notename-field">Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        id="notename-field"
                                        className="form-control"
                                        placeholder="Enter name"
                                        name='name'
                                        value={formik.values.name || ''}
                                        onChange={formik.handleChange}
                                        isInvalid={!!formik.errors.name}
                                    />
                                    {formik.errors.name && formik.touched.name ? (
                                        <Form.Control.Feedback type="invalid">{formik.errors.name}</Form.Control.Feedback>
                                    ) : null}
                                </Form.Group>
                            </Col>

                            <Col lg={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label htmlFor="date-field">Add Date</Form.Label>
                                    <FlatPickr
                                        name="date"
                                        className="form-control"
                                        id="customerdate"
                                        placeholder="Select date"
                                        options={{
                                            mode: "single",
                                            dateFormat: 'd M, Y',
                                        }}
                                        onChange={(date: any) => formik.setFieldValue("date", moment(date[0]).format("DD MMMM ,YYYY"))}
                                        value={formik.values.date || ''}
                                    />
                                    {formik.errors.date && formik.touched.date ? (
                                        <Form.Control.Feedback type="invalid" className='d-block'>{formik.errors.date}</Form.Control.Feedback>
                                    ) : null}
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-3">
                            <Form.Label htmlFor="category-input">Category</Form.Label>
                            <Form.Select name="category" id="category-input"
                                value={formik.values.category || ''}
                                onChange={formik.handleChange}
                                isInvalid={!!formik.errors.category}>
                                <option value="Management">Management</option>
                                <option value="Skills">Skills</option>
                                <option value="Ideas">Ideas</option>
                                <option value="Prototyping">Prototyping</option>
                                <option value="Global">Global</option>
                                <option value="Development">Development</option>
                                <option value="UI UX Design">UI UX Design</option>
                            </Form.Select>
                            {formik.errors.category && formik.touched.category ? (
                                <Form.Control.Feedback type="invalid">{formik.errors.category}</Form.Control.Feedback>
                            ) : null}
                        </Form.Group>

                        <div>
                            <Form.Label>Note Details</Form.Label>

                            <CKEditor
                                editor={ClassicEditor}
                                onReady={(editor) => {
                                    editorRef.current = editor;
                                }}
                                data={formik.values.description} // Provide the initial data for the editor
                                onChange={handleEditorChange}
                            />
                            {formik.errors.description && formik.touched.description ? (
                                <Form.Control.Feedback type="invalid" className='d-block'>{formik.errors.description}</Form.Control.Feedback>
                            ) : null}

                        </div>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleModalClose}>
                            Close
                        </Button>
                        <Button type="submit" id="addNew" variant="primary">
                            {!!isEdit ? "Update notes" : "Add notes"}
                        </Button>

                    </Modal.Footer>
                </Form>
            </Modal>
        </React.Fragment>
    )
}

export default NotesModal