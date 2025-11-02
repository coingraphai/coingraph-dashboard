import React, { useEffect, useState } from 'react'
import { Button, Col, Form, Modal, Row } from 'react-bootstrap'

import dummy from "assets/images/users/user-dummy-img.jpg"

import * as Yup from "yup";
import { useDispatch } from 'react-redux';
import { useFormik } from 'formik';

import { addListview as onAddListview, updateListview as onUpdateListview } from "slices/thunk";
import { PatternFormat } from 'react-number-format';
import moment from 'moment';
import FlatPickr from 'react-flatpickr'
import Select from 'react-select';

interface modal {
  isShow: boolean,
  hideModal: () => void,
  isEdit: boolean,
  edit: any,
  handleShow: () => void,
  handleClose: () => void,
}
interface optionsType {
  value: string,
  label: string
}

const ListViewAdd = ({ isShow, hideModal, isEdit, edit, handleShow, handleClose }: modal) => {

  const options: optionsType[] = [
    { value: 'Lead', label: 'Lead' },
    { value: 'Partner', label: 'Partner' },
    { value: 'Exiting', label: 'Exiting' },
    { value: 'Long', label: 'Long' },
    { value: 'Design', label: 'Design' },
    { value: 'Designer', label: 'Designer' },
  ]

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
      name: (edit && edit.name) || '',
      picture: (edit && edit.picture) || '',
      company: (edit && edit.company) || '',
      email: (edit && edit.email) || '',
      phone: (edit && edit.phone) || '',
      member: (edit && edit.member) || '',
      tag: (edit && edit.tag) || [],
      date: (edit && edit.date) || '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Please Enter Your Name"),
      company: Yup.string().required("Please Enter Your Company Name"),
      email: Yup.string().email().required('Please Enter Email'),
      picture: Yup.string().required("Please select an image"),
      phone: Yup.number().required('Please Enter Your Phone Number'),
      member: Yup.string().required('Please Enter Membership'),
      tag: Yup.array().min(1, 'Select at least one option').required('Select at least one option'),
      date: Yup.string().required('Please Add Date')
    }),
    onSubmit: (values: any) => {
      if (isEdit) {
        const UpdateCustomer = {
          id: values.id,
          name: values.name,
          picture: values.picture,
          company: values.company,
          email: values.email,
          phone: values.phone,
          member: values.member,
          tag: values.tag,
          date: values.date,
        }
        dispatch(onUpdateListview(UpdateCustomer));
        formik.resetForm();
      } else {
        const newCustomer = {
          id: (Math.floor(Math.random() * (30 - 20)) + 20),
          picture: values['picture'],
          name: values['name'],
          company: values['company'],
          email: values['email'],
          phone: values['phone'],
          member: values['member'],
          tag: values['tag'],
          date: values['date']
        }
        dispatch(onAddListview(newCustomer));
        formik.resetForm();
      }

      if (values == null) {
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

  const selectedOptions = formik.values.tag.map((value: string) => {
    const option = options.find((opt) => opt.value === value);
    return option || { value, label: value };
  });

  return (
    <React.Fragment>
      <>
        <Modal show={isShow} onHide={handleClose} centered id="showModal" >
          <Modal.Header closeButton className="bg-soft-info p-3">
            <Modal.Title as="h5" id="createTaskLabel">{!!isEdit ? "Edit Customer" : "Add customer"}</Modal.Title>
          </Modal.Header>
          <Form className="tablelist-form" autoComplete="off" onSubmit={formik.handleSubmit}>
            <Modal.Body>
              <div id="alert-error-msg" className="d-none alert alert-danger py-2"></div>
              <input type="hidden" id="id-field" />
              <Row className="g-3">
                <Col lg={12}>
                  <div className="text-center">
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
                  </div>
                  <div>
                    <Form.Label htmlFor="customername-field">Name</Form.Label>
                    <Form.Control
                      type="text"
                      id="customername-field"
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
                  </div>
                </Col>
                <Col lg={12}>
                  <div>
                    <Form.Label htmlFor="company_name-field">Company Name</Form.Label>
                    <Form.Control
                      type="text"
                      id="company_name-field"
                      className="form-control"
                      placeholder="Enter company name"
                      name='company'
                      value={formik.values.company || ''}
                      onChange={formik.handleChange}
                      isInvalid={!!formik.errors.company}
                    />
                    {formik.errors.company && formik.touched.company ? (
                      <Form.Control.Feedback type="invalid">{formik.errors.company}</Form.Control.Feedback>
                    ) : null}
                  </div>
                </Col>
                <Col lg={12}>
                  <div>
                    <label htmlFor="membership-field">Membership</label>
                    <Form.Select
                      name="member" id="membership-field"
                      value={formik.values.member || ''}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      isInvalid={!!formik.errors.member}>
                      <option value="Basic">Basic</option>
                      <option value="Silver">Silver</option>
                      <option value="Golden">Golden</option>
                    </Form.Select>
                    {formik.errors.member && formik.touched.member ? (
                      <Form.Control.Feedback type="invalid">{formik.errors.member}</Form.Control.Feedback>
                    ) : null}
                  </div>
                </Col>
                <Col lg={12}>
                  <div >
                    <label htmlFor="date-field">Contacted Date</label>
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
                  </div>
                </Col>
                <Col lg={12}>
                  <div>
                    <Form.Label htmlFor="email_id-field">Email ID</Form.Label>
                    <Form.Control type="text" id="email_id-field" className="form-control" placeholder="Enter email"
                      name='email'
                      value={formik.values.email || ''}
                      onChange={formik.handleChange}
                      isInvalid={!!formik.errors.email} />
                    {formik.errors.email && formik.touched.email ? (
                      <Form.Control.Feedback type="invalid">{formik.errors.email}</Form.Control.Feedback>
                    ) : null}
                  </div>
                </Col>
                <Col lg={12}>
                  <div>
                    <Form.Label htmlFor="phone-field">Phone</Form.Label>
                    <PatternFormat
                      className="form-control"
                      id="phone-field"
                      displayType="input"
                      type='text'
                      placeholder="Enter phone no"
                      name="phone"
                      value={formik.values.phone || ''}
                      onChange={formik.handleChange}
                      format="### ### ####" />
                    {formik.errors.phone && formik.touched.phone ? (
                      <Form.Control.Feedback type="invalid" className='d-block'>{formik.errors.phone}</Form.Control.Feedback>
                    ) : null}
                  </div>
                </Col>
                <Col lg={12}>
                  <div>
                    <Form.Label htmlFor="taginput-choices" className="font-size-13 text-muted">Tags</Form.Label>
                    <Select
                      name="tag"
                      value={selectedOptions}
                      onBlur={formik.handleBlur}
                      onChange={(selectedOptions: any) => {
                        const selectedValues = selectedOptions.map((option: any) => option.value);
                        formik.setFieldValue('tag', selectedValues);
                      }}
                      isMulti
                      options={options}

                    />
                    {formik.touched.tag && formik.errors.tag ? (
                      <Form.Control.Feedback type="invalid" className='d-block'>{formik.errors.tag}</Form.Control.Feedback>
                    ) : null}
                  </div>
                </Col>
              </Row>
            </Modal.Body>
            <Modal.Footer>
              <div className="hstack gap-2 justify-content-end">
                <Button variant="light" onClick={hideModal}>
                  Close
                </Button>
                <Button variant="success" id="add-btn" type="submit">
                  {!!isEdit ? "Update" : "Add customer"}
                </Button>
              </div>
            </Modal.Footer>
          </Form>
        </Modal>
      </>
    </React.Fragment>
  )
}

export default ListViewAdd