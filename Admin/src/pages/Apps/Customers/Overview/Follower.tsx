import Pagination from 'Common/Pagination'
import { followdata } from 'Common/data'
import React, { useEffect, useState } from 'react'
import { Button, Card, Col, Row, Tab } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { createSelector } from 'reselect'
import { getOverview as onGetOverview } from 'slices/thunk'

const Follower = () => {

    const [data, setData] = useState(followdata);

    const handleButtonClick = (id: any) => {
        setData((prevData) =>
            prevData.map((item: any) =>
                item.id === id ? { ...item, isToggled: !item.isToggled } : item
            )
        );
    };

    // thunk
    const dispatch = useDispatch<any>();

    const selectList = createSelector(
        (state: any) => state.Listview,
        (over) => ({
            overviewList: over.overviewList
        })
    );

    const { overviewList } = useSelector(selectList);


    // get data
    useEffect(() => {
        dispatch(onGetOverview())
    }, [dispatch]);

    useEffect(() => {
        setData(overviewList)
    }, [overviewList])

    // pagination
    const [currentPage, setCurrentPage] = useState<number>(1);

    const perPageData = 16;

    return (
        <React.Fragment>
            <Tab.Pane id="followers" eventKey="followers">

                <h5 className="mb-4">Followers <span className="badge bg-primary align-middle ms-1">248</span></h5>

                <Row>
                    {
                        data.map((item: any) => (
                            <Col xl={3} lg={4} sm={6} key={item.id}>
                                <Card className="card-animate">
                                    <Card.Body>
                                        <div className="d-flex gap-3">
                                            <img src={item.pic} alt="" className="avatar-sm rounded-1" />
                                            <div className="flex-grow-1">
                                                <Link to="/pages-profile"><h6>{item.username}</h6></Link>
                                                <p className="text-muted mb-0"><i className="bi bi-geo-alt align-middle me-1"></i> {item.location}</p>
                                            </div>
                                            <div>
                                                {
                                                    item.flw ?
                                                        <Button className={`btn-subtle-primary btn-sm custom-toggle ${item.isToggled ? '' : 'active'
                                                            }`} onClick={() => handleButtonClick(item.id)}>
                                                            <span className="icon-off">  Unfollow </span>
                                                            <span className="icon-on">  Follow </span>
                                                        </Button>
                                                        :
                                                        <Button className={` btn-subtle-primary btn-sm custom-toggle ${item.isToggled ? 'active' : ''}`} onClick={() => handleButtonClick(item.id)}>
                                                            <span className="icon-off">  Unfollow </span>
                                                            <span className="icon-on">  Follow </span>
                                                        </Button>
                                                }
                                            </div>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))
                    }

                </Row>
                <Pagination
                    perPageData={perPageData}
                    data={data}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    currentData={data}
                    className="row align-items-center mb-4 justify-content-between text-center text-sm-start"
                />
            </Tab.Pane>
        </React.Fragment>
    )
}

export default Follower