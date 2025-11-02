import AddInvoice from 'Common/CrudModal/AddInvoice'
import EditInvoice from 'Common/CrudModal/EditInvoice'
import { DeleteModal } from 'Common/DeleteModal'
import Spinners from 'Common/Spinner'
import NoSearchResult from 'Common/Tabledata/NoSearchResult'
import { handleSearchData } from 'Common/Tabledata/SorttingData'
import TableContainer from 'Common/Tabledata/TableContainer'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Button, Card, Col, Form, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { createSelector } from 'reselect'
import { getInvoiceTabledata as onGetInvoiceTable, deleteInvoiceTable as onDeleteInvoiceTable } from 'slices/thunk'
interface invoiceProps {
    isShow: any,
    hideInvoiceModal: any
}

const InvoiceTable = ({ isShow, hideInvoiceModal }: invoiceProps) => {

    const dispatch = useDispatch<any>();

    const selectInvoicetable = createSelector(
        (state: any) => state.Invoice,
        (state) => ({
            invoicetableList: state.invoicetableList,
            loading: state.loading
        })
    );

    const { invoicetableList, loading } = useSelector(selectInvoicetable);

    const [invoiceTable, setInvoiceTable] = useState<any>([])
    const [isLoading, setLoading] = useState<boolean>(loading)

    // search
    const handleSearch = (ele: any) => {
        let item = ele.value.toLowerCase();

        if (item === "All Tasks") {
            setInvoiceTable([...invoicetableList]);
        } else {
            handleSearchData({ data: invoicetableList, item: item, setState: setInvoiceTable })
        }
    }

    // get data
    useEffect(() => {
        dispatch(onGetInvoiceTable())
    }, [dispatch]);

    useEffect(() => {
        setInvoiceTable(invoicetableList)
    }, [invoicetableList])

    // delete data

    const [delet, setDelet] = useState<boolean>(false);
    const [deletid, setDeletid] = useState<any>();
    const handleDeleteModal = useCallback((id: any) => {
        setDelet(!delet);
        setDeletid(id);
    }, [delet])

    const handleDeleteId = () => {
        dispatch(onDeleteInvoiceTable(deletid.id))
        setDelet(false)
    }


    // edit data

    const [editInvoice, setEditInvoice] = useState<boolean>(false);
    const [edit, setEdit] = useState<any>();

    const handleCloseEdit = () => setEditInvoice(false);
    const handleEditInvoice = (item: any) => {
        setEditInvoice(true)
        setEdit({
            id: item.id,
            invoiceno: item.invoiceno,
            customer: item.customer,
            email: item.email,
            createDate: item.createDate,
            dueDate: item.dueDate,
            amount: item.amount,
            status: item.status
        })
    }


    const columns = useMemo(
        () => [
            {
                header: <Form.Check type="checkbox" id="checkAll" label="" />,
                accessorKey: "id",
                key: "id",
                enableColumnFilter: false,
                enableSorting: false,
                cell: () => (
                    <Form>
                        <Form.Check type="checkbox" id="checkAll" label="" />
                    </Form>
                ),
            },
            {
                header: "ID",
                accessorKey: "invoiceno",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => (
                    <Link to={"/apps-invoices-overview/" + cell.row.original.id}>#TBS{cell.getValue()}</Link>
                )
            },
            {
                header: "Customer Name",
                accessorKey: "customer",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Email",
                accessorKey: "email",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Create Date",
                accessorKey: "createDate",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Due Date",
                accessorKey: "dueDate",
                enableColumnFilter: false,
                enableSorting: true,
            },
            {
                header: "Amount",
                accessorKey: "amount",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => (
                    <>${cell.row.original.amount}</>
                ),
            },
            {
                header: "Status",
                accessorKey: "status",
                key: "status",
                enableColumnFilter: false,
                enableSorting: true,
                cell: (cell: any) => {
                    switch (cell.row.original.status) {
                        case "Paid":
                            return <span className={`badge bg-success-subtle text-success`} >{cell.row.original.status}</span>
                        case "Refund":
                            return <span className={`badge bg-danger-subtle text-danger`} >{cell.row.original.status}</span>
                        case "Unpaid":
                            return <span className={`badge bg-danger-subtle text-danger`} >{cell.row.original.status}</span>
                        case "Pending":
                            return <span className={`badge bg-warning-subtle text-warning`} >{cell.row.original.status}</span>
                        default:
                            return <span className={`badge bg-primary-subtle text-primary`} >{cell.row.original.status}</span>
                    }
                }
            },
            {
                header: "Action",
                enableColumnFilter: false,
                enableSorting: false,
                cell: (cell: any) =>
                    <ul className="d-flex gap-2 list-unstyled mb-0">
                        <li>
                            <Link to={"/apps-invoices-overview/" + cell.row.original.id} className="btn btn-subtle-primary btn-icon btn-sm" >
                                <i className="ph-eye"></i>
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="btn btn-subtle-secondary btn-icon btn-sm"
                                onClick={() => { const item = cell.row.original; handleEditInvoice(item); }}
                            >
                                <i className="ph-pencil"></i>
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="btn btn-subtle-danger btn-icon btn-sm"
                                onClick={() => { const item = cell.row.original; handleDeleteModal(item); }}
                            >
                                <i className="ph-trash"></i>
                            </Link>
                        </li>
                    </ul>,
            },

        ], [handleDeleteModal])


    return (
        <React.Fragment>
            <Row id="invoiceList">
                <div className="col-lg-12">
                    <Card>
                        <Card.Header>
                            <Row className="align-items-center g-3 g-lg-2">
                                <Col lg={3} className="me-auto">
                                    <h6 className="card-title mb-0">Invoices List</h6>
                                </Col>
                                <Col xl={3} md={3}>
                                    <div className="search-box" >
                                        <Form.Control type="text" className="search" placeholder="Search for invoice, date, client or something..." onChange={(e) => handleSearch(e.target)} />
                                        <i className="ri-search-2-line search-icon"></i>
                                    </div>
                                </Col>
                                <Col md="auto">
                                    <Button variant="subtle-danger" className="d-none" id="remove-actions"
                                    // onClick={deleteMultiple}
                                    >
                                        <i className="ri-delete-bin-2-line"></i>
                                    </Button>
                                </Col>
                            </Row>
                        </Card.Header>

                        <Card.Body>
                            {
                                isLoading ?
                                    <Spinners setLoading={setLoading} />
                                    :
                                    <>
                                        {invoiceTable && invoiceTable.length > 0 ?
                                            <TableContainer
                                                isPagination={true}
                                                columns={columns}
                                                data={invoiceTable || []}
                                                customPageSize={10}
                                                tableClass="table-centered align-middle table-custom-effect table-nowrap mb-0"
                                                theadClass="table-light"
                                                isBordered={false}
                                                divClassName="table-responsive table-card"
                                                PaginationClassName="row align-items-center mt-4 pt-3"
                                            />
                                            : <NoSearchResult />
                                        }
                                    </>
                            }
                        </Card.Body>
                    </Card>
                </div>
            </Row>

            <DeleteModal show={delet} handleClose={handleDeleteModal} deleteModalFunction={handleDeleteId} />
            <ToastContainer />

            <AddInvoice isShow={isShow} handleClose={hideInvoiceModal} handleShow={isShow} />

            <EditInvoice isShow={editInvoice} handleClose={handleCloseEdit} edit={edit} />

        </React.Fragment>


    )
}

export default InvoiceTable