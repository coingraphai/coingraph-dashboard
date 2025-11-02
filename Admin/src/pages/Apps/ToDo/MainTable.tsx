import ToDoModal from 'Common/CrudModal/TodoModal';
import { DeleteModal } from 'Common/DeleteModal';
import NoSearchResult from 'Common/Tabledata/NoSearchResult';
import { SorttingData, handleSearchData, sortElementsById } from 'Common/Tabledata/SorttingData';
import TableContainer from 'Common/Tabledata/TableContainer';
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Badge, Button, Card, Col, Form, Image, OverlayTrigger, Row, Tooltip } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { createSelector } from 'reselect';
import { getToDoList as onGetToDoList, deleteToDo as onDeleteToDo } from "slices/thunk";
import Spinners from 'Common/Spinner';

import img6 from 'assets/images/users/avatar-6.jpg';
import img7 from 'assets/images/users/avatar-7.jpg';
import img8 from 'assets/images/users/avatar-8.jpg';
import { ToastContainer } from 'react-toastify';

const MainTable = () => {

    const dispatch = useDispatch<any>();
    const selectTodoListData = createSelector(
        (state: any) => state.Todo,
        (state) => ({
            todoList: state.todoList,
            loading: state.loading
        })
    );

    // Inside your component
    const { todoList, loading } = useSelector(selectTodoListData);
    const [isLoading, setLoading] = useState<boolean>(loading)

    const [todo, setTodo] = useState<any>();

    useEffect(() => {
        dispatch(onGetToDoList())
    }, [dispatch])

    //add modal state
    const [modal, setModal] = useState<boolean>(false);
    const handleAddModal = useCallback(() => { setModal(!modal); setEditItem(null); }, [modal]);
    const handleShow = () => setModal(true)

    //edit modal state
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [editItem, setEditItem] = useState<any>();

    const handleEditModal = useCallback((item: any) => {
        setIsEdit(true);
        handleAddModal();
        setEditItem({
            id: item.id,
            todo: item.todo,
            assignedto: item.assignedto,
            status: item.status,
            priority: item.priority,
            dueDate: item.dueDate
        })
    }, [handleAddModal])

    //delet modal
    const [delet, setDelet] = useState<boolean>(false);
    const [deleteId, setDeleteId] = useState<any>();

    const deleteModalFunction = () => {
        dispatch(onDeleteToDo(deleteId))
        setDelet(false)
    }

    const handleClose = () => setDelet(false);
    const handleDeleteShow = useCallback((id: any) => {
        setDelet(true);
        setDeleteId(id);
    }, []);
    useEffect(() => {
        setTodo(todoList)
    }, [todoList])

    // search
    const handleSearch = (ele: any) => {
        let item = ele.value;

        if (item === "All Tasks") {
            setTodo([...todoList]);
        } else {
            handleSearchData({ data: todoList, item: item, setState: setTodo })
        }
    }

    // sorting
    const handleSort = (option: any) => {
        if (option.value === 'By ID') {
            sortElementsById({ data: todoList, item: 'id', setState: setTodo });
        } else if (option.value === 'By Name') {
            SorttingData({ data: todoList, item: 'todo', setState: setTodo });
        } else {
            setTodo([...todoList]);
        }
    };

    const handleSearchTaskList = (ele: any) => {
        let item = ele.value;
        handleSearchData({ data: todoList, item: item, setState: setTodo })
    }

    const columns = useMemo(
        () => [
            {
                header: "Task Name",
                accessorKey: "todo",
                cell: (cell: any) => {
                    const id = cell.row.original.id;
                    return (
                        <div className="d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                                <div className="task-handle px-1 bg-light rounded">: :</div>
                            </div>
                            <div className="flex-grow-1">
                                <Form.Check>
                                    <Form.Check.Input type="checkbox" className="me-1" value={id} id={`todo${id}`} defaultChecked={cell.row.original.checkedElem} />
                                    <Form.Check.Label htmlFor={`todo${id}`}> {cell.getValue()}</Form.Check.Label>
                                </Form.Check>
                            </div>
                        </div>
                    )
                },
                enableColumnFilter: false,
                enableSorting: false
            },
            {
                header: "Assigned",
                accessorKey: "assignedto",
                cell: (cell: any) => {
                    const showImg: number = 3;
                    const assignedElem: any = cell.row.original.assignedto.slice(0, showImg);
                    const elemLength: any = cell.row.original.assignedto.length - showImg;

                    return (
                        <>
                            <div className="avatar-group flex-nowrap">
                                {
                                    assignedElem?.map((img: any, index: number) => (
                                        <Link to="#" className="avatar-group-item" key={index}>
                                            <OverlayTrigger
                                                placement="top"
                                                overlay={
                                                    <Tooltip id="tooltiptop">{img.name}</Tooltip>
                                                }
                                            >
                                                <img src={img.avatar.src} alt="" width={36} height={36} className="rounded-circle avatar-xxs" />
                                            </OverlayTrigger>
                                        </Link>
                                    ))
                                }
                                {
                                    cell.row.original.assignedto.length > showImg &&
                                    <Link to="#" className="avatar-group-item">
                                        <OverlayTrigger
                                            placement="top"
                                            overlay={
                                                <Tooltip id="tooltiptop">{elemLength} More</Tooltip>
                                            }
                                        >
                                            <div className="avatar-xxs">
                                                <div className="avatar-title rounded-circle">{elemLength}+</div>
                                            </div>
                                        </OverlayTrigger>
                                    </Link>
                                }
                            </div>
                        </>
                    )
                },
                enableColumnFilter: false,
                enableSorting: false
            },
            {
                header: "Due Date",
                accessorKey: "dueDate",
                enableColumnFilter: false,
                enableSorting: false,
            },
            {
                header: "Status",
                enableColumnFilter: false,
                enableSorting: false,
                accessorKey: "status",
                cell: (cell: any) => {
                    switch (cell.getValue()) {
                        case "New":
                            return <Badge text="info" bg="info-subtle" className="text-uppercase">{cell.getValue()}</Badge>
                        case "Pending":
                            return <Badge text="warning" bg="warning-subtle" className="text-uppercase">{cell.getValue()}</Badge>
                        case "Inprogress":
                            return <Badge text="secondary" bg="secondary-subtle" className="text-uppercase">{cell.getValue()}</Badge>
                        default:
                            return <Badge text="success" bg="success-subtle" className="text-uppercase">{cell.getValue()}</Badge>
                    }
                },
            },
            {
                header: "Priority",
                enableColumnFilter: false,
                enableSorting: false,
                accessorKey: "priority",
                cell: (cell: any) => {
                    switch (cell.getValue()) {
                        case "Low":
                            return <Badge bg="success" className="text-uppercase">{cell.getValue()}</Badge>
                        case "Medium":
                            return <Badge bg="warning" className="text-uppercase">{cell.getValue()}</Badge>
                        default:
                            return <Badge bg="danger" className="text-uppercase">{cell.getValue()}</Badge>
                    }
                }
            },
            {
                header: "Action",
                enableColumnFilter: false,
                enableSorting: false,
                cell: (cell: any) => {
                    return (
                        <ul className="hstack gap-2">
                            <Button variant="subtle-danger" size="sm" className="remove-list"
                                onClick={() => {
                                    const id = cell.row.original.id;
                                    handleDeleteShow(id)
                                }}
                            >

                                <i className="ri-delete-bin-5-fill align-bottom"></i>
                            </Button>
                            <Button variant="subtle-info" size="sm" className="edit-list"
                                onClick={() => {
                                    const item = cell.row.original;
                                    handleEditModal(item)
                                }}>
                                <i className="ri-pencil-fill align-bottom"></i>
                            </Button>
                        </ul>
                    )
                }
            },
        ], [
        handleDeleteShow,
        handleEditModal]
    )

    return (
        <React.Fragment>
            <Col xxl>
                <Card>
                    <Card.Header>
                        <div className="d-flex gap-2 align-items-center">
                            <div className="avatar-sm flex-shrink-0">
                                <div className="avatar-title bg-secondary-subtle text-secondary rounded fs-3">
                                    <i className="bi bi-android"></i>
                                </div>
                            </div>
                            <div className="flex-grow-1">
                                <h5 className="fs-lg">Judia React</h5>
                                <p className="text-muted mb-0">05 June, 2023</p>
                            </div>

                            <div className="avatar-group flex-nowrap flex-shrink-0">
                                <OverlayTrigger
                                    placement="top"
                                    overlay={<Tooltip>Marian Angel</Tooltip>}
                                >
                                    <Link to="#" className="avatar-group-item">
                                        <Image src={img6} alt="" className="rounded-circle avatar-xxs" />
                                    </Link>
                                </OverlayTrigger>

                                <OverlayTrigger
                                    placement="top"
                                    overlay={<Tooltip>Johnnie Walton</Tooltip>}
                                >
                                    <Link to="#" className="avatar-group-item">
                                        <Image src={img7} alt="" className="rounded-circle avatar-xxs" />
                                    </Link>
                                </OverlayTrigger>

                                <OverlayTrigger
                                    placement="top"
                                    overlay={<Tooltip>Donna Weston</Tooltip>}
                                >
                                    <Link to="#" className="avatar-group-item">
                                        <Image src={img8} alt="" className="rounded-circle avatar-xxs" />
                                    </Link>
                                </OverlayTrigger>


                            </div>

                            <div className="flex-shrink-0">
                                <Button variant="subtle-primary">
                                    Share <i className="bi bi-share align-baseline ms-1"></i>
                                </Button>
                            </div>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        {
                            isLoading ? <Spinners setLoading={setLoading} />
                                :
                                <>
                                    <div className="p-3 bg-light rounded mb-4">
                                        <Row className="g-2">
                                            <div className="col-lg-auto">
                                                <Form.Select className="form-control" name="choices-select-sortlist" id="choices-select-sortlist"
                                                    onChange={(e: any) => handleSort(e.target)}
                                                >
                                                    <option value="Sort">Sort</option>
                                                    <option value="By ID">By ID</option>
                                                    <option value="By Name">By Name</option>
                                                </Form.Select>
                                            </div>
                                            <div className="col-lg-auto">
                                                <Form.Select className="form-control" name="choices-select-status" id="choices-select-status"
                                                    onChange={(e: any) => handleSearch(e.target)}
                                                >
                                                    <option value="All Tasks">All Tasks</option>
                                                    <option value="Completed">Completed</option>
                                                    <option value="Inprogress">Inprogress</option>
                                                    <option value="Pending">Pending</option>
                                                    <option value="New">New</option>
                                                </Form.Select>
                                            </div>
                                            <div className="col-lg">
                                                <div className="search-box">
                                                    <Form.Control type="text" id="searchTaskList" className="search" placeholder="Search task name" onChange={(e) => handleSearchTaskList(e.target)} />
                                                    <i className="ri-search-line search-icon"></i>
                                                </div>
                                            </div>
                                            <div className="col-lg-auto">
                                                <Button variant="primary" className="createTask" type="button" onClick={handleAddModal}>
                                                    <i className="ri-add-fill align-bottom"></i> Add Tasks
                                                </Button>
                                            </div>
                                        </Row>
                                    </div>

                                    <div className="todo-content position-relative px-4 mx-n4" id="todo-content">
                                        <div className="todo-task" id="todo-task">

                                            <>
                                                {todo && todo.length > 0 ?
                                                    <TableContainer
                                                        columns={columns}
                                                        data={todo || []}
                                                        tableClass="align-middle position-relative table-nowrap"
                                                        theadClass="table-active"
                                                        customPageSize={10}
                                                        isPagination={true}
                                                    />
                                                    : <NoSearchResult />
                                                }
                                            </>
                                        </div>
                                    </div>
                                </>
                        }
                    </Card.Body>
                </Card>
            </Col>
            <DeleteModal show={delet} handleClose={handleClose} deleteModalFunction={deleteModalFunction} />
            <ToDoModal show={modal} isEdit={isEdit} editItem={editItem} handleClose={handleAddModal} handleShow={handleShow} />
            <ToastContainer />
        </React.Fragment>
    )
}

export default MainTable