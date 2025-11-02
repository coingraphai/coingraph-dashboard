import BreadCrumb from 'Common/BreadCrumb'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Card, Col, Container, Dropdown, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getNotes as onGetNotes, deleteNotes as onGetDeleteNotes } from 'slices/thunk'
import { createSelector } from 'reselect'
import { useDispatch, useSelector } from 'react-redux'
import Spinners from 'Common/Spinner'

import { DeleteModal } from 'Common/DeleteModal'
import Pagination from 'Common/Pagination'
import NotesModal from 'Common/CrudModal/NotesModal'
import { ToastContainer } from 'react-toastify'

const Notes = () => {

    document.title = "Notes | Judia - Admin & Dashboard Template"

    const [notelistdata, setNotelist] = useState<any>([])

    const dispatch = useDispatch<any>();

    const selectInvoicetable = createSelector(
        (state: any) => state.Note,
        (state) => ({
            notelist: state.notelist,
            loading: state.loading
        })
    );

    const { notelist, loading } = useSelector(selectInvoicetable);
    const [isLoading, setLoading] = useState<boolean>(loading)

    // modal

    const [showModal, setShowModal] = useState<boolean>(false);

    const handleModalClose = () => {
        setShowModal(!showModal);
        setEditItem(null);
        setIsEdit(false)
    };

    //edit modal state
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [editItem, setEditItem] = useState<any>(null);

    const handleShow = () => setShowModal(true);
    const handleAddModal = useCallback(() => setShowModal(!showModal), [showModal, setShowModal]);
    const handleEditModal = useCallback((item: any) => {

        setIsEdit(true);
        setShowModal(!showModal)
        setEditItem({
            id: item.id,
            title: item.title,
            category: item.category,
            name: item.name,
            date: item.date,
            picture: item.picture,
            description: item.description
        })
    }, [showModal])


    // Delete modal

    const [delet, setDelet] = useState<boolean>(false);
    const [deletid, setDeletid] = useState<number>();

    const handleClose = () => setDelet(false);
    const handleDeleteShow = (id: any) => {
        setDelet(true);
        setDeletid(id);
    };

    const deleteModalFunction = () => {
        handleClose();
        dispatch(onGetDeleteNotes(deletid))
    }

    useEffect(() => {
        dispatch(onGetNotes())
    }, [dispatch])

    // pagination
    const [currentPage, setCurrentPage] = useState<number>(1);

    const perPageData = 8;
    const indexOfLast = currentPage * perPageData;
    const indexOfFirst = indexOfLast - perPageData;
    const currentdata = useMemo(() => notelist?.slice(indexOfFirst, indexOfLast), [notelist, indexOfFirst, indexOfLast])

    // get data

    useEffect(() => {
        setNotelist(currentdata)
    }, [currentdata]);

    const getCategoryClass = (category: string) => {
        switch (category) {
            case 'Management':
                return 'text-danger';
            case 'Skills':
                return 'text-success';
            case 'Ideas':
                return 'text-warning';
            case 'Prototyping':
                return 'text-primary';
            case 'Global':
                return 'text-secondary';
            case 'Development':
                return 'text-info';
            default:
                return 'text-success';
        }
    };

    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb isNote={true} isAppOne={true} isNotesTitle={true} handleModalClose={handleModalClose} />

                <Row id="notes-list">
                    {isLoading ? <Spinners setLoading={setLoading} />
                        :

                        (notelistdata || []).map((item: any, idx: any) => {
                            const categoryClass = getCategoryClass(item.category)
                            return (
                                <Col xl={3} lg={4} sm={6} key={idx}>
                                    <Card className="card-height-100" >
                                        <Card.Body className="d-flex flex-column">
                                            <div className="d-flex align-items-center gap-2 mb-3">
                                                <div className={`flex-grow-1 ${categoryClass}`}>
                                                    <i className="bi bi-circle align-baseline me-1 fs-xs"></i>
                                                    {item.category}
                                                </div>
                                                <div className="flex-shrink-0 text-muted">
                                                    <i className="bi bi-lock"></i>
                                                </div>
                                            </div>
                                            <h5 className="card-title">{item.title}</h5>
                                            <div className="text-muted">
                                                <p>{item.description}</p>
                                            </div>
                                            <div className="d-flex align-items-center gap-2 mt-auto">
                                                <img src={item.picture} alt="" className="avatar-xs rounded-circle" />
                                                <div className="flex-grow-1">
                                                    <Link to="#!">
                                                        <h6 className="mb-1 fs-sm">{item.name}</h6>
                                                    </Link>
                                                    <p className="text-muted fs-xs fw-normal mb-0">{item.date}</p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <Dropdown>
                                                        <Dropdown.Toggle variant="subtle-secondary" size="sm" className='arrow-none'>
                                                            <i className="ri-more-fill align-middle"></i>
                                                        </Dropdown.Toggle>
                                                        <Dropdown.Menu>
                                                            <Dropdown.Item className="view-item-btn" href="#">
                                                                <i className="ri-eye-fill align-bottom me-2 text-muted"></i> View
                                                            </Dropdown.Item>
                                                            <Dropdown.Item
                                                                className="edit-item-btn"
                                                                data-bs-toggle="modal"
                                                                href="#addNewNote"
                                                                onClick={() => { handleEditModal(item); }}
                                                            >
                                                                <i className="ri-pencil-fill align-bottom me-2 text-muted"></i> Edit
                                                            </Dropdown.Item>
                                                            <Dropdown.Item
                                                                className="remove-item-btn"
                                                                data-bs-toggle="modal"
                                                                href="#removeNotesModal"
                                                                onClick={() => handleDeleteShow(item.id)}
                                                            >
                                                                <i className="ri-delete-bin-fill align-bottom me-2 text-muted"></i> Delete
                                                            </Dropdown.Item>
                                                        </Dropdown.Menu>
                                                    </Dropdown>
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            )
                        })}

                </Row>

                <Pagination
                    perPageData={perPageData}
                    data={notelist}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    currentData={notelistdata}
                    className="row align-items-center mb-4 justify-content-between text-center text-sm-start"
                />

            </Container>

            {/* Add */}

            <NotesModal handleModalClose={handleModalClose} showModal={showModal} isEdit={isEdit} edit={editItem} handleShow={handleShow} handleClose={handleAddModal} />

            {/* Delete */}

            <DeleteModal show={delet} handleClose={handleClose} deleteModalFunction={deleteModalFunction} />
            <ToastContainer />
        </React.Fragment>
    )
}

export default Notes;