import { DeleteModal } from 'Common/DeleteModal';
import { SorttingData } from 'Common/Tabledata/SorttingData';
import TableContainer from 'Common/Tabledata/TableContainer'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Button, Dropdown, Form } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import AddFileManager from 'Common/CrudModal/AddFileManager';

import {
    getFileManage as onGetFileManage,
    deleteFileManage as onDeleteFileManage
} from "slices/thunk"

interface fileProps {
    pageSize: number;
    props?: string;
}
interface ColumnType {
    header: string | JSX.Element,
    accessorKey: string,
    enableColumnFilter: boolean,
    enableSorting: boolean,
    Cell?: (cell: any) => JSX.Element | any
}

const Filetabel = ({ pageSize, props }: fileProps) => {

    const [filedata, setFiledataTable] = useState<any>([])

    // Redux

    const dispatch = useDispatch<any>();

    const selectmanageList = createSelector(
        (state: any) => state.FileManager,
        (list) => ({
            filemanagelist: list.filemanagelist
        })
    );

    const { filemanagelist } = useSelector(selectmanageList);


    // get data
    useEffect(() => {
        dispatch(onGetFileManage())
    }, [dispatch]);

    useEffect(() => {
        setFiledataTable(filemanagelist)
    }, [filemanagelist])

    // Delete modal

    const [delet, setDelet] = useState<boolean>(false);
    const [deletid, setDeletid] = useState<any>();
    const handleDeleteModal = useCallback((id: any) => {
        setDelet(!delet);
        setDeletid(id);
    }, [delet])

    const handleDeleteId = () => {
        dispatch(onDeleteFileManage(deletid.id))
        setDelet(false)
    }

    // Edit
    const [showModal, setShowModal] = useState<boolean>(false);
    const [editOrder, setEditOrder] = useState<any>([]);
    const [isEdit, setIsEdit] = useState<boolean>(false);

    const handleShow = () => setShowModal(true);
    const handleClose = () => setShowModal(false);

    const handleEditShow = useCallback((arg: any) => {
        const order = arg;
        setIsEdit(true);
        setShowModal(true);
        setEditOrder({
            id: order?.id,
            name: order?.name,
            items: order?.items,
            sizeData: order?.sizeData,
            date: order?.date,
        });
    }, []);


    // Sorting
    const [sortby, setSortBy] = useState('Docs Type');

    const handleSort = (column: string, value: string) => {
        setSortBy(value)
        if (column === "Docs Type") {
            SorttingData({ data: filemanagelist, item: "name", setState: setFiledataTable })
        } else {
            SorttingData({ data: filemanagelist, item: column, setState: setFiledataTable })
        }
    };

    const columns: ColumnType[] = useMemo(
        () => [
            {
                header: <input className="form-check-input" type="checkbox" />,
                accessorKey: "id",
                enableColumnFilter: false,
                enableSorting: false,
                cell: (cell: any) => (
                    <Form.Check className="checkbox-product-list">
                        <input className="form-check-input" type="checkbox" value={cell.row.original.checkbox} id={cell.row.original.checkid} />
                        <label className="form-check-label" htmlFor={cell.row.original.checkid}></label>
                    </Form.Check>
                ),
            },
            {
                header: "Type",
                accessorKey: "type",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => (
                    <i className={`bi ${cell.row.original.type} text-${cell.row.original.color}-emphasis fs-4`}></i>
                )
            },
            {
                header: "Document Name",
                accessorKey: "name",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "File Item",
                accessorKey: "items",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Size",
                accessorKey: "size",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => {
                    const getSize = cell.row.original.sizeData >= 1 ? "MB" : "KB";
                    const size = cell.row.original.size ? cell.row.original.size : getSize;
                    return (
                        <span>{cell.row.original.sizeData} {size} </span>
                    )
                }
            },
            {
                header: "Last Modified",
                accessorKey: "date",
                enableColumnFilter: false,
                enableSorting: true,

            },
            {
                header: "Action",
                accessorKey: "action",
                enableColumnFilter: false,
                enableSorting: false,
                cell: (cell: any) => (
                    <Dropdown>
                        <Dropdown.Toggle
                            className='btn btn-icon btn-subtle-secondary btn-sm dropdown-btn arrow-none'
                        >
                            <i className="ri-more-fill align-middle"></i>
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="dropdown-menu-end">
                            <Dropdown.Item href="#"><i className="ri-eye-fill align-bottom me-2 text-muted"></i>View</Dropdown.Item>
                            <Dropdown.Item className="edit-item-btn" href="#showModal" data-bs-toggle="modal"
                                onClick={() => {
                                    const orderDate: any = cell.row.original;
                                    handleEditShow(orderDate)
                                }}>
                                <i className="ri-pencil-fill align-bottom me-2 text-muted"></i>
                                Edit
                            </Dropdown.Item>
                            <Dropdown.Item className="remove-item-btn" href="#deleteRecordModal" data-bs-toggle="modal"
                                onClick={() => { const item = cell.row.original; handleDeleteModal(item); }}>
                                <i className='ri-delete-bin-fill align-bottom me-2 text-muted'></i>
                                Delete
                            </Dropdown.Item>
                        </Dropdown.Menu>

                    </Dropdown>
                )
            },
        ], [handleDeleteModal, handleEditShow])

    return (
        <React.Fragment>
            <div id="FileManegerList" className="mt-2">
                <div className={`d-flex align-items-center gap-2 ${props === "Recent" ? "mb-2" : "mb-3"}`}>
                    <h6 className="card-title flex-grow-1 mb-0">{props} Files</h6>
                    <Dropdown className='sortable-dropdown flex-shrink-0'>
                        <Dropdown.Toggle className='text-reset dropdown-btn arrow-none' as="a" href="#!" id="sortDropdown">
                            <span className="fw-semibold text-uppercase">Sort by: </span>
                            <span className="text-muted dropdown-title">{sortby} </span>
                            <i className="bi bi-chevron-down ms-1 align-baseline"></i>
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                            <Dropdown.Item onClick={() => handleSort('type', 'Docs Type')}>Docs Type</Dropdown.Item>
                            <Dropdown.Item onClick={() => handleSort('size', 'Size')}>Size</Dropdown.Item>
                            <Dropdown.Item onClick={() => handleSort('date', 'Date')}>Date</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                    <Button variant="subtle-danger" className="d-none" id="remove-actions">
                        <i className="ri-delete-bin-2-line"></i></Button>
                    {
                        props !== "Recent" &&
                        <Button variant='primary' className="createFile-modal" data-bs-target="#createFileModal" onClick={handleShow}><i className="ri-add-line align-bottom me-1"></i> Create
                            File</Button>
                    }
                </div>
                <TableContainer
                    isPagination={true}
                    columns={columns}
                    data={filedata || []}
                    customPageSize={pageSize || 10}
                    theadClass="text-muted"
                    tableClass="table-borderless table-custom table-centered align-middle table-nowrap mb-0"
                    isBordered={false}
                    PaginationClassName="align-items-center my-3 justify-content-between row text-center text-sm-start"
                />
            </div>

            <DeleteModal show={delet} handleClose={handleDeleteModal} deleteModalFunction={handleDeleteId} />
            <AddFileManager isEdit={isEdit} show={showModal} edit={editOrder} handleClose={handleClose} handleShow={handleShow} />
        </React.Fragment>
    )
}

export default Filetabel