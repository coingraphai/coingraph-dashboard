import React, { useEffect, useState } from 'react'
import { Button, Card, Col, Form, Modal } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useFormik } from 'formik';
import * as Yup from "yup";
import { createSelector } from 'reselect'
import { getTodoProjects as onGetTodoProjects, getTodoInsights as onGetTodoInsights, addToDoInsights as onAddToDoInsights, addToDoProjects as onAddToDoProjects } from 'slices/thunk';
interface todoInsightsType {
    id: number;
    img: string;
    name: string
}

const SidebarTodo = () => {

    const [todoType, setTodoType] = useState<string>('');
    // modal
    const [show, setIsShow] = useState<boolean>(false)
    const handleClose = () => {
        setIsShow(!show);
    };

    const handleInsights = () => {
        setTodoType("Insights");
        handleClose();
    }
    const handleProjects = () => {
        setTodoType("Projects");
        handleClose();
    }

    const dispatch = useDispatch<any>();

    const selectore = createSelector(
        (state: any) => state.Todo,
        // (todoInsights: any) => todoInsights,
        // (todoProject: any) => todoProject
        (state: any) => ({
            todoInsights: state.todoInsights,
            todoProject: state.todoProject,
        })
    )

    const { todoInsights, todoProject } = useSelector(selectore);

    useEffect(() => {
        dispatch(onGetTodoInsights())
        dispatch(onGetTodoProjects())
    }, [dispatch])

    // formik 
    const formik: any = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: true,

        initialValues: {
            name: '',
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Please provide a folder name."),
        }),
        onSubmit: (values: any) => {
            if (todoType === "Insights") {
                const newInsights = {
                    id: (Math.floor(Math.random() * (30 - 20)) + 20),
                    img: "bi bi-bezier",
                    name: values['name']
                }
                dispatch(onAddToDoInsights(newInsights));
                formik.resetForm();
            } else {
                const newProject = {
                    id: (Math.floor(Math.random() * (30 - 20)) + 20),
                    img: "bi bi-bezier",
                    name: values['name']
                }
                dispatch(onAddToDoProjects(newProject));
                formik.resetForm();
            }

            if (values === null) {
                setIsShow(true)
            } else {
                setIsShow(false)
            }
        }
    });
    return (
        <React.Fragment>
            <Col xxl={3} className='todo-sidebar'>
                <Card>
                    <Card.Body className="border-bottom">
                        {/* Todo List Menu */}
                        <ul className="list-unstyled todo-menu vstack gap-1 mb-0">
                            <li>
                                <Link to="#!" className="active">
                                    <i className="bi bi-house-door align-baseline me-1"></i> Home
                                </Link>
                            </li>
                            <li>
                                <Link to="#!">
                                    <i className="bi bi-list-check align-baseline me-1"></i> My Task
                                </Link>
                            </li>
                            <li>
                                <Link to="#!">
                                    <i className="bi bi-bell align-baseline me-1"></i> Inbox{' '}
                                    <span className="badge bg-danger rounded-circle align-baseline">5</span>
                                </Link>
                            </li>
                        </ul>
                    </Card.Body>
                    <Card.Body>
                        <div className="d-flex align-items-center gap-2 mb-2">
                            <h6 className="flex-grow-1 mb-0">Insights</h6>
                            <div className="flex-shrink-0">
                                <Button variant="subtle-primary" size="sm" onClick={handleInsights}>
                                    <i className="bi bi-plus-circle"></i>
                                </Button>
                            </div>
                        </div>
                        <ul className="list-unstyled vstack gap-1 todo-menu">
                            {
                                todoInsights && (todoInsights || []).map((item: todoInsightsType, index: number) => (
                                    <li key={index}>
                                        <Link to="#!">
                                            <i className={`${item.img} align-baseline me-1`}></i> {item.name}
                                        </Link>
                                    </li>

                                ))
                            }
                        </ul>
                        <div className="d-flex align-items-center gap-2 mb-2">
                            <h6 className="flex-grow-1 mb-0">Projects</h6>
                            <div className="flex-shrink-0">
                                <Button variant="subtle-primary" size="sm" onClick={handleProjects}>
                                    <i className="bi bi-plus-circle"></i>
                                </Button>
                            </div>
                        </div>
                        <ul className="list-unstyled vstack gap-1 todo-menu">

                            {
                                todoProject && (todoProject || []).map((item: todoInsightsType, index: number) => (
                                    <li key={index}>
                                        <Link to="#!">
                                            <i className={`${item.img} align-baseline me-1`}></i> {item.name}
                                        </Link>
                                    </li>

                                ))
                            }

                        </ul>
                    </Card.Body>
                </Card>
            </Col>

            <Modal show={show} onHide={handleClose} className='zoomIn' contentClassName='border-0' centered>
                <Modal.Header className='p-3 bg-success-subtle' closeButton>
                    <Modal.Title as="h5" id="createFolderModalLabel">Create Project</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form autoComplete="off" className="createfolder-form" id="createfolder-form" onSubmit={formik.handleSubmit}>
                        <div className="mb-4">
                            <Form.Label htmlFor="foldername-input">Project Name</Form.Label>
                            <Form.Control
                                type="text"
                                id="foldername-input"
                                placeholder="Enter project name"
                                name="name"
                                value={formik.values.name || ''}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                isInvalid={!!formik.errors.name} />
                            {formik.errors.name && formik.touched.name ? (
                                <Form.Control.Feedback type="invalid"> {formik.errors.name} </Form.Control.Feedback>
                            ) : null}
                        </div>
                        <div className="hstack gap-2 justify-content-end">
                            <button type="button" className="btn btn-ghost-success" onClick={handleClose}><i className="ri-close-line align-bottom"></i> Close</button>
                            <button type="submit" className="btn btn-primary" id="addNewFolder">Add Project</button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>

        </React.Fragment>
    )
}

export default SidebarTodo