import React, { useEffect } from 'react'
import { Card, Col, Dropdown } from 'react-bootstrap'
import { WeeklyVisitorChart } from './Charts'
import { useDispatch, useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import { getweeklyVisitorChart as onGetweeklyVisitorChart } from 'slices/thunk'
import CustomDropdownToggle from 'Common/CustomDropdownToggle';

const WeeklyVisitors = () => {
    const dispatch = useDispatch<any>();

    const selectDashboardData = createSelector(
        (state: any) => state.DashboardAnalytics,
        (state) => ({
            visitorData: state.visitorData,
        })
    );

    // Inside your component
    const { visitorData } = useSelector(selectDashboardData);
    const onWeeklyVisitor = (chartType: any) => {
        dispatch(onGetweeklyVisitorChart(chartType))
    }

    useEffect(() => {
        dispatch(onGetweeklyVisitorChart('currentYear'))
    }, [dispatch])
    return (
        <React.Fragment>
            <Col xl={3} lg={6}>
                <Card className="card-height-100">
                    <Card.Header className="d-flex">
                        <h5 className="card-title mb-0 flex-grow-1">Weekly Visitors</h5>
                        <div className="flex-shrink-0">
                            <Dropdown className="card-header-dropdown">

                                <Dropdown.Toggle as={CustomDropdownToggle} className="text-reset dropdown-btn">
                                    <span className="text-muted fs-lg">
                                        <i className="bi bi-three-dots-vertical"></i>
                                    </span>
                                </Dropdown.Toggle>
                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#" onClick={() => onWeeklyVisitor('currentYear')}>Current Years</Dropdown.Item>
                                    <Dropdown.Item href="#" onClick={() => onWeeklyVisitor('lastYear')}>Last Years</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <WeeklyVisitorChart series={visitorData} dataColors='["--tb-info", "--tb-primary"]' />
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default WeeklyVisitors