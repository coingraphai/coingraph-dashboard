import { todoimg } from "Common/data/todo";
import React, { useEffect, useState } from "react";
import { Modal, ModalHeader, ModalBody, ModalTitle, Form, Row, Col, Button, Tooltip, OverlayTrigger } from "react-bootstrap";
import Flatpickr from "react-flatpickr";
import SimpleBar from "simplebar-react";
// import moment from "moment";

// Formik
import * as Yup from "yup";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { addToDo as onAddToDo, updateToDo as onUpdateToDo } from "slices/thunk";
import { Link } from "react-router-dom";
import moment from "moment";

interface modal {
    show: boolean,
    isEdit: boolean,
    editItem: any,
    handleShow: any,
    handleClose: any,
}
interface ImgData {
    id: number,
    name: string;
    avatar: {
        src: string;
    };
}
const ToDoModal = ({ isEdit, show, handleClose, handleShow, editItem }: modal) => {

    const dispatch = useDispatch<any>();
    const [droplist, setDroplist] = useState<any>(false);
    const [imgStore, setImgStore] = useState<any>();

    const validation: any = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: true,
        initialValues: {
            id: (editItem && editItem.id) || '',
            todo: (editItem && editItem.todo) || '',
            assignedto: (editItem && editItem.assignedto) || [],
            status: (editItem && editItem?.status) || '',
            priority: (editItem && editItem.priority) || '',
            dueDate: (editItem && editItem.dueDate) || ''
        },
        validationSchema: Yup.object({
            todo: Yup.string().required("Please Enter Your Todo Name"),
            status: Yup.string().required('status is required'),
        }),
        onSubmit: (values: any) => {
            if (isEdit) {
                const UpdateTodo = {
                    id: values.id,
                    todo: values.todo,
                    assignedto: values.assignedto,
                    status: values.status,
                    priority: values.priority,
                    dueDate: values.dueDate
                }
                dispatch(onUpdateToDo(UpdateTodo));
                validation.resetForm();
            } else {
                const newTodo = {
                    id: (Math.floor(Math.random() * (30 - 20)) + 20),
                    todo: values['todo'],
                    assignedto: values['assignedto'],
                    status: values['status'],
                    priority: values['priority'],
                    dueDate: values['dueDate']
                }
                dispatch(onAddToDo(newTodo));
                validation.resetForm();
            }

            if (values === null) {
                handleShow();
            } else {
                handleClose();
                setImgStore('')
            }
        }
    });

    const handleClick = (item: ImgData) => {
        const newData = [...imgStore, item];
        setImgStore(newData);
        validation.setFieldValue('assignedto', newData)
    }

    useEffect(() => {
        setImgStore((editItem && editItem.assignedto) || [])
    }, [editItem])



    return (
        <React.Fragment>
            <Modal id="createTask" contentClassName="border-0" centered show={show} onHide={handleClose}>
                <ModalHeader className="p-3 bg-soft-success" closeButton>
                    <ModalTitle as="h5" id="createTaskLabel">{!!isEdit ? "Edit Task" : "Create Task"}</ModalTitle>
                </ModalHeader>
                <ModalBody>
                    <Form id="creattask-form" autoComplete="off" onSubmit={(e: any) => {
                        e.preventDefault();
                        validation.handleSubmit();
                        return false;
                    }}>
                        <Form.Control type="hidden" id="taskid-input" />
                        <div className="mb-3">
                            <Form.Label htmlFor="task-title-input">Task Title</Form.Label>
                            <Form.Control
                                type="text"
                                id="task-title-input"
                                placeholder="Enter task title"
                                name="todo"
                                value={validation.values.todo || ''}
                                onChange={validation.handleChange}
                                isInvalid={!!validation.errors.todo}
                            />
                            {validation.errors.todo && validation.touched.todo ? (
                                <Form.Control.Feedback type="invalid">{validation.errors.todo}</Form.Control.Feedback>
                            ) : null}
                        </div>
                        <div className="mb-3 position-relative">
                            <Form.Label htmlFor="task-assign-input">Assigned To</Form.Label>
                            <div className="avatar-group justify-content-center" id="assignee-member">
                                {
                                    imgStore && (imgStore || []).map((imageUrl: ImgData, index: number) => {
                                        return (
                                            <Link className="avatar-group-item mb-2" to="#" key={index}>
                                                <OverlayTrigger
                                                    placement="top"
                                                    overlay={
                                                        <Tooltip id="tooltiptop">{imageUrl?.name}</Tooltip>
                                                    }>
                                                    <img src={imageUrl?.avatar?.src} width={36} height={36}
                                                        alt="" className="rounded-circle avatar-xs" />
                                                </OverlayTrigger>
                                            </Link>
                                        )
                                    })
                                }
                            </div>
                            <div className="select-element">
                                <button className={`btn btn-light w-100 d-flex justify-content-between ${droplist ? 'show' : ''}`} type="button" onClick={() => setDroplist(!droplist)}>
                                    <span>Assigned To<b id="total-assignee" className="mx-1"> {imgStore?.length || 0}</b>Members</span> <i className="ti ti-chevron-down"></i>
                                </button>
                                <div className={`w-100 dropdown-menu ${droplist ? "show" : ""}`}>
                                    <SimpleBar style={{ maxHeight: '141px' }}>
                                        <ul className="list-unstyled mb-0">
                                            {(todoimg || []).map((item: ImgData, index: any) => (
                                                <li key={index}>
                                                    <Link to="#" className="dropdown-item d-flex align-items-center" onClick={() => handleClick(item)}>
                                                        <div className="avatar-xxs flex-shrink-0 me-2">
                                                            <img src={item.avatar.src} alt="" className="img-fluid rounded-circle" />
                                                        </div>
                                                        <div className="flex-grow-1">{item.name}</div>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </SimpleBar>
                                </div>
                            </div>
                        </div>
                        <Row className="g-4 mb-3">
                            <Col lg={6}>
                                <Form.Label htmlFor="task-status">Status</Form.Label>
                                <select className="form-control" id="task-status-input"
                                    name="status"
                                    value={validation.values.status}
                                    onChange={validation.handleChange}
                                >
                                    <option value="all">Status</option>
                                    <option defaultValue="New">New</option>
                                    <option value="Inprogress">Inprogress</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Completed">Completed</option>
                                </select>
                                {validation.errors.status && validation.touched.status ? (
                                    <Form.Control.Feedback type="invalid">{validation.errors.status}</Form.Control.Feedback>
                                ) : null}
                            </Col>
                            <Col lg={6}>
                                <Form.Label htmlFor="priority-field">Priority</Form.Label>
                                <select className="form-control" id="priority-field"
                                    name="priority"
                                    value={validation.values.priority}
                                    onChange={validation.handleChange}>
                                    <option defaultValue="all">Priority</option>
                                    <option value="High">High</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Low">Low</option>
                                </select>
                                {validation.errors.priority && validation.touched.priority ? (
                                    <Form.Control.Feedback type="invalid">{validation.errors.priority}</Form.Control.Feedback>
                                ) : null}
                            </Col>
                        </Row>
                        <div className="mb-4">
                            <Form.Label htmlFor="task-duedate-input">Due Date:</Form.Label>
                            <Flatpickr
                                id="task-duedate-input"
                                name="dueDate"
                                className="form-control"
                                placeholder="Due date"
                                options={{
                                    mode: "single",
                                    dateFormat: "d M, Y",
                                }}
                                onChange={(data: any) => validation.setFieldValue("dueDate", moment(data[0]).format("DD MMMM ,YYYY"))}
                                value={validation.values.dueDate || ''}
                            />
                            {validation.errors.dueDate && validation.touched.dueDate ? (
                                <Form.Control.Feedback type="invalid">{validation.errors.dueDate}</Form.Control.Feedback>
                            ) : null}
                        </div>

                        <div className="hstack gap-2 justify-content-end">
                            <Button type="button" variant="ghost-success" onClick={handleClose}><i className="ri-close-fill align-bottom"></i> Close</Button>
                            <Button type="submit" variant="primary" id="addNewTodo"> {!!isEdit ? "Save" : "Add Task"}</Button>
                        </div>
                    </Form>
                </ModalBody>
            </Modal>
        </React.Fragment>
    );
}

export default ToDoModal;