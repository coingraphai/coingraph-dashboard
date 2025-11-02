import ListViewAdd from 'Common/CrudModal/ListViewAdd';
import { DeleteModal } from 'Common/DeleteModal';
import Spinners from 'Common/Spinner';
import NoSearchResult from 'Common/Tabledata/NoSearchResult';
import TableContainer from 'Common/Tabledata/TableContainer';
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Badge, Dropdown, Form } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { createSelector } from 'reselect';
import { getListview as onGetListview, deleteListview as onDeleteListview } from "slices/thunk";

interface columnsType {
  header: any,
  accessorKey: string,
  key?: string,
  enableColumnFilter: boolean,
  enableSorting: boolean,
  Cell?: (cell: any) => JSX.Element
}

const ListTable = ({ setIsShow, isShow, hideModal }: any) => {

  const dispatch = useDispatch<any>();

  const selectList = createSelector(
    (state: any) => state.Listview,
    (list) => ({
      listviewList: list.listviewList,
      loading: list.loading
    })
  );

  const { listviewList, loading } = useSelector(selectList);
  const [isLoading, setLoading] = useState<boolean>(loading)
  const [listdatatable, setListDataTable] = useState<any>([])

  // get data
  useEffect(() => {
    dispatch(onGetListview())
  }, [dispatch]);

  useEffect(() => {
    setListDataTable(listviewList)
  }, [listviewList])

  // Delete modal

  const [delet, setDelet] = useState<boolean>(false);
  const [deletid, setDeletid] = useState<any>();
  const handleDeleteModal = useCallback((id: any) => {
    setDelet(!delet);
    setDeletid(id);
  }, [delet])

  const handleDeleteId = () => {
    dispatch(onDeleteListview(deletid.id))
    setDelet(false)
  }


  //edit modal state
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [editItem, setEditItem] = useState<any>();


  const handleShow = () => setIsShow(true)
  const handleAddModal = useCallback(() => { setIsShow(!isShow); setEditItem(null); setIsEdit(false) }, [isShow, setIsShow]);

  const handleEditModal = useCallback((item: any) => {

    setIsEdit(true);
    // handleAddModal();
    setIsShow(!isShow)
    setEditItem({
      id: item.id,
      name: item.name,
      picture: item.picture,
      company: item.company,
      email: item.email,
      phone: item.phone,
      member: item.member,
      tag: item.tag,
      date: item.date
    })
  }, [isShow, setIsShow])

  // Table
  const columns: columnsType[] = useMemo(
    () => [
      {
        header: () => (
          <Form>
            <Form.Check type="checkbox" label="" />
          </Form>
        ),
        accessorKey: "id",
        key: "id",
        enableColumnFilter: false,
        enableSorting: false,
        cell: () => (
          <Form>
            <Form.Check type="checkbox" label="" />
          </Form>
        ),
      },
      {
        header: "Customer",
        accessorKey: "name",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cell: any) => {

          return (
            <div className="d-flex align-items-center gap-2">
              <div className="flex-shrink-0">
                <img src={cell.row.original.picture} alt="" className="avatar-xxs rounded-circle" />
              </div>
              <Link to="/apps-customers-overview" className="text-reset"><h6 className="mb-0 flex-grow-1 text-reset contactname">{cell.getValue()}</h6></Link>
            </div>
          )
        }
      },
      {
        header: "Company",
        accessorKey: "company",
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Membership",
        accessorKey: "member",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cell: any) => {

          switch (cell.row.original.member) {
            case "Basic":
              return <Badge bg="secondary">{cell.row.original.member}</Badge>
            case "Silver":
              return <Badge bg="info">{cell.row.original.member}</Badge>
            case "Golden":
              return <Badge bg="warning">{cell.row.original.member}</Badge>
            default:
              return <Badge bg="success">{cell.row.original.member}</Badge>
          }
        }
      },
      {
        header: "Email",
        accessorKey: "email",
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Phone No",
        accessorKey: "phone",
        enableColumnFilter: false,
        enableSorting: true,

      },
      {
        header: "Last Contacted",
        accessorKey: "date",
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Tags",
        accessorKey: "tag",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cell: any) => {
          return (
            <div className="d-flex gap-1">
              {cell.row.original.tag.map((item: string, indx: number) => <Badge key={indx} bg="light" className="text-body">{item}</Badge>)}
            </div>
          )
        }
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
              <i className="bi bi-three-dots-vertical"></i>
            </Dropdown.Toggle>
            <Dropdown.Menu className="dropdown-menu-end">
              <Dropdown.Item href={process.env.PUBLIC_URL + "/apps-customers-overview"}>Overview</Dropdown.Item>
              <Dropdown.Item className="edit-item-btn" href="#showModal" data-bs-toggle="modal"
                onClick={() => { const item = cell.row.original; handleEditModal(item); }}
              >
                Edit
              </Dropdown.Item>
              <Dropdown.Item className="remove-item-btn" href="#deleteRecordModal" data-bs-toggle="modal"
                onClick={() => { const item = cell.row.original; handleDeleteModal(item); }}
              >
                Delete
              </Dropdown.Item>
            </Dropdown.Menu>

          </Dropdown>
        )
      },
    ], [handleEditModal, handleDeleteModal])

  return (
    <React.Fragment>
      {
        isLoading ? <Spinners setLoading={setLoading} />
          :
          <>
            {listdatatable && listdatatable.length > 0 ?
              <TableContainer
                isPagination={true}
                columns={columns}
                data={listdatatable || []}
                customPageSize={10}
                theadClass="table-light"
                tableClass="table-custom align-middle table-borderless table-custom-effect table-nowrap mb-0 transaction-table"
                isBordered={false}
                PaginationClassName="align-items-center row mt-3 mb-3 ps-3 pe-3"
              />
              : <NoSearchResult />
            }
          </>
      }

      {/* Delete */}

      <DeleteModal show={delet} handleClose={handleDeleteModal} deleteModalFunction={handleDeleteId} />
      <ToastContainer />


      {/* Add */}
      <ListViewAdd isShow={isShow} hideModal={hideModal} isEdit={isEdit} handleShow={handleShow} handleClose={handleAddModal} edit={editItem} />
    </React.Fragment>
  )
}

export default ListTable