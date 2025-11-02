import BreadCrumb from 'Common/BreadCrumb'
import Pagination from 'Common/Pagination'
import Spinners from 'Common/Spinner'
import React, { useEffect, useMemo, useState } from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { createSelector } from 'reselect'
import { getIco as onGetIco } from 'slices/thunk'

const Icopage = () => {

    document.title = "ICO Listing | Judia Admin & Dashboard Template"

    const dispatch = useDispatch<any>();

    const selectIcoList = createSelector(
        (state: any) => state.Transaction,
        (state) => ({
            icoList: state.icoList,
            loading: state.loading
        })
    );

    const { icoList, loading } = useSelector(selectIcoList);
    const [isLoading, setLoading] = useState<boolean>(loading)
    const [ico, setIco] = useState<any>([])

    // pagination
    const [currentPage, setCurrentPage] = useState<number>(1);

    const perPageData = 16;
    const indexOfLast = currentPage * perPageData;
    const indexOfFirst = indexOfLast - perPageData;

    const currentdata = useMemo(() => icoList?.slice(indexOfFirst, indexOfLast), [icoList, indexOfFirst, indexOfLast])

    // get data
    useEffect(() => {
        dispatch(onGetIco())
    }, [dispatch]);

    useEffect(() => {
        setIco(currentdata)
    }, [currentdata])

    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb iscustombreadcrumb={true} title='ICO Listing' pageTitle='Crypto' isCustomizer={true} />
                <Row id="ico-list">
                    {isLoading ? <Spinners setLoading={setLoading} />
                        :
                        ico.map((item: any, idx: any) => (
                            <Col xl={3} lg={4} sm={6} key={idx}>
                                <Card>
                                    <Card.Body>
                                        <div className='d-flex gap-2 mb-4'>
                                            <img src={item.logoImg} alt="" className='avatar-xs' />
                                            <div className='flex-grow-1'>
                                                <Link to="/apps-crypto-coin-overview" className='stretched-link'>
                                                    <h6 className='fs-md mb-1'>{item.name}</h6>
                                                </Link>
                                                <p className='text-muted mb-0'>{item.category}</p>
                                            </div>
                                            <div>
                                                <span className={`badge bg-${item.color}-subtle text-${item.color}`}>{item.status}</span>
                                            </div>
                                        </div>
                                        <div className='d-flex gap-2'>
                                            <div className="flex-grow-1">
                                                <p className='text-muted fw-semibold fs-md mb-1'>
                                                    <span className="text-primary">{item.current}</span>
                                                    {item.price}
                                                </p>
                                                <p className='text-muted mb-0'>Token</p>
                                            </div>
                                            <div className='flex-shrink-0 text-end'>
                                                <p className='text-primary fw-semibold fs-md mb-1'>{item.percentage}</p>
                                                <p className='text-muted mb-0'>{item.days}</p>
                                            </div>
                                        </div>
                                    </Card.Body>

                                </Card>
                            </Col>
                        ))
                    }
                </Row>

                <Row className='mb-4 align-items-center' id="pagination-element">
                    <Pagination
                        perPageData={perPageData}
                        data={icoList}
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        currentData={ico}
                        className="align-items-center justify-content-between text-center text-sm-start pe-0"
                    />
                </Row>

            </Container>
        </React.Fragment>
    )
}

export default Icopage