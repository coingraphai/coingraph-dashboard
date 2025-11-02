import React from 'react'
import NoSearchResult from "Common/Tabledata/NoSearchResult";
import TableContainer from "Common/Tabledata/TableContainer";
import { useCallback, useMemo, useState } from "react";
import { Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch } from 'react-redux'
import { deleteCrypto as onDeleteCrypto } from "slices/thunk";
import { DeleteModal } from "Common/DeleteModal";
import Spinners from "Common/Spinner";

// img 
import btc from "assets/images/svg/crypto-icons/btc.svg"
import eth from "assets/images/svg/crypto-icons/eth.svg"
import usdt from "assets/images/svg/crypto-icons/usdt.svg"
import sol from "assets/images/svg/crypto-icons/sol.svg"
import ltc from "assets/images/svg/crypto-icons/ltc.svg"
import trx from "assets/images/svg/crypto-icons/trx.svg"

interface cryptoProps {
  pagesize?: number,
  pagination?: boolean,
  setEditagencies?: any,
  setAgencieslist?: any,
  handeleEditModal?: any,
  agencieslist?: any,
  crypto: any;
  tableClass: string;
  divClassName: string;
  loading: boolean;
}

const CommonTable = ({ pagesize, pagination, setEditagencies, setAgencieslist, handeleEditModal, agencieslist, divClassName, crypto, tableClass, loading }: cryptoProps) => {
  const [isLoading, setLoading] = useState<boolean>(loading)

  const dispatch = useDispatch<any>();

  //edit modal
  const handleEdit = useCallback((item: any) => {
    handeleEditModal();
    setEditagencies(true);
    setAgencieslist({
      id: item.id,
      name: item.name,
      price: item.price,
      symbol: item.symbol,
      percent1h: item.percent1h,
      percent24h: item.percent24h,
      percent7d: item.percent7d,
      marketCap: item.marketCap,
      volume24h: item.volume24h,
      color1h: item.color1h,
      color24h: item.color24h,
      color7d: item.color7d
    })
  }, [setAgencieslist, setEditagencies, handeleEditModal]);

  // delete modal
  const [show, setShow] = useState<boolean>(false);
  const handleDeleteShow = useCallback((ele: any) => { setShow(true); setAgencieslist(ele) }, [setAgencieslist]);
  const handleDeleteClose = () => setShow(false);

  //delete modal
  const deleteModalFunction = () => {
    if (agencieslist) {
      dispatch(onDeleteCrypto(agencieslist.id));
    }
    setShow(false)
  }

  const getRecord = (symbol: any) => {
    switch (symbol) {
      case 'BTC':
        return btc;
      case 'LTC':
        return ltc;
      case 'SOL':
        return sol;
      case 'USDT':
        return usdt;
      case 'ETH':
        return eth;
      default:
        return trx;
    }
  };


  // Column
  const columns = useMemo(
    () => [
      {
        header: "#",
        accessorKey: "id",
        key: "id",
        enableColumnFilter: false,
      },
      {
        header: "Name",
        accessorKey: "name",
        key: "name",
        enableColumnFilter: false,
        cell: (cell: any) => {
          const imgs = getRecord(cell.row.original.symbol)
          return (
            <Link to="/apps-crypto-coin-overview" className="d-flex gap-2 align-items-center" key={cell.value} >
              <img src={imgs} alt="" className="avatar-xxs" />
              <h6 className="mb-0"> {cell.row.original.name} <span className="badge bg-light text-body fw-normal">{cell.row.original.symbol}</span>
              </h6>
            </ Link>
          )
        },
      },
      {
        header: "Price",
        accessorKey: "price",
        key: "price",
        enableColumnFilter: false,
        Cell: (cell: any) => <span>${cell.row.original.price}</span>,
      },
      {
        header: "1h %",
        accessorKey: "percent1h",
        key: "percent1h",
        enableColumnFilter: false,
        Cell: (cell: any) => <span className={`text-${cell.row.original.color1h}`}>{cell.row.original.percent1h}%</span>,
      },
      {
        header: "24h %",
        accessorKey: "percent24h",
        key: "percent24h",
        enableColumnFilter: false,
        Cell: (cell: any) => <span className={`text-${cell.row.original.color24h}`}>{cell.row.original.percent24h}%</span>,
      },
      {
        header: "7d %",
        accessorKey: "percent7d",
        key: "percent7d",
        enableColumnFilter: false,
        Cell: (cell: any) => <span className={`text-${cell.row.original.color7d}`}>{cell.row.original.percent7d}%</span>,
      },
      {
        header: "Market Cap",
        accessorKey: "marketCap",
        key: "marketCap",
        enableColumnFilter: false,
        Cell: (cell: any) => <span>${cell.row.original.marketCap}</span>,
      },
      {
        header: "Volume (24h)",
        accessorKey: "volume24h",
        key: "volume24h",
        enableColumnFilter: false,
        Cell: (cell: any) => <span>${cell.row.original.volume24h}</span>,
      },
      {
        header: "Action",
        key: "action",
        enableColumnFilter: false,
        cell:(cell: any) => (
          <Dropdown>
            <Dropdown.Toggle variant="subtle-primary" size="sm" className="arrow-none btn-icon">
              <i className="bi bi-three-dots-vertical"></i>
            </Dropdown.Toggle>

            <Dropdown.Menu align="end">
              <Dropdown.Item href={process.env.PUBLIC_URL + "/apps-crypto-coin-overview"}>Overview</Dropdown.Item>
              <Dropdown.Item href="#" onClick={() => handleEdit(cell)}>Edit</Dropdown.Item>
              <Dropdown.Item href="#" onClick={() => handleDeleteShow(cell)}>delete</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ),
      },
    ], [handleEdit, handleDeleteShow])

  return (
    <React.Fragment>
      {
        isLoading ? <Spinners setLoading={setLoading} /> : <>
          {crypto && (crypto.length > 0) ?
            <TableContainer
              isPagination={pagination}
              columns={columns}
              data={crypto || []}
              customPageSize={pagesize}
              tableClass={tableClass}
              divClassName={divClassName}
              PaginationClassName="align-items-center mt-3 justify-content-between row text-center text-sm-start"
              isBordered={false}
            />
            : <NoSearchResult />
          }
        </>
      }

      <DeleteModal show={show} handleClose={handleDeleteClose} deleteModalFunction={deleteModalFunction} />

    </React.Fragment>
  )
}

export default CommonTable