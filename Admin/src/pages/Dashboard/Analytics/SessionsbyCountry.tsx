import React, { useEffect } from 'react'
import { Card, Col, Dropdown } from 'react-bootstrap'
import CustomDropdownToggle from 'Common/CustomDropdownToggle';
import { getAudienceSessionsbyCountry as onGetAudienceSessionsbyCountry } from '../../../slices/thunk';
import { useDispatch, useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import { SessionCountryChart } from './sessionchart';

const SessionsbyCountry = () => {

    const dispatch = useDispatch<any>();

    const selectChart = createSelector(
        (state: any) => state.DashboardAnalytics,
        (state) => ({
            audienceSessions: state.audienceSessions,
        }),
    )
    const { audienceSessions } = useSelector(selectChart);

    const handleSearchData = (chartType: any) => {
        dispatch(onGetAudienceSessionsbyCountry(chartType))
    }
    useEffect(() => {
        dispatch(onGetAudienceSessionsbyCountry('Current'))
    }, [dispatch])
    return (
        <React.Fragment>
            <Col xl={4} lg={6}>
                <Card className="card-height-100">
                    <Card.Header className="d-flex">
                        <h5 className="card-title mb-0 flex-grow-1">Audience Sessions by Country</h5>
                        <div className="flex-shrink-0">

                            <Dropdown className="card-header-dropdown">
                                <Dropdown.Toggle as={CustomDropdownToggle} className="text-reset dropdown-btn">
                                    <span className="text-muted fs-lg">
                                        <i className="bi bi-three-dots-vertical"></i>
                                    </span>
                                </Dropdown.Toggle>

                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#" onClick={() => handleSearchData('Current')}>Current Years</Dropdown.Item>
                                    <Dropdown.Item href="#" onClick={() => handleSearchData('Last')}>Last Years</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <SessionCountryChart series={audienceSessions} dataColors='["--tb-primary", "--tb-card-bg"]' />
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default SessionsbyCountry