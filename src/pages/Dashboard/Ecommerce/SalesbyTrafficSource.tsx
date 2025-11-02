import React, { useEffect } from 'react'
import { Card, Col, Dropdown } from 'react-bootstrap'
import { TrafficSource } from './Charts'
import { useDispatch, useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import { getTrafficChart as onGetTrafficChart } from '../../../slices/thunk';
import CustomDropdownToggle from 'Common/CustomDropdownToggle';

const SalesbyTrafficSource = () => {
    const dispatch = useDispatch<any>();

    const selectDashboardData = createSelector(
        (state: any) => state.DashboardEcommerce,
        (state) => ({
            trafficData: state.trafficData,
        })
    );

    // Inside your component
    const { trafficData }: any = useSelector(selectDashboardData);
   

    const onTrafficSource = (chartType: any) => {
       
        dispatch(onGetTrafficChart(chartType))
    }

    useEffect(() => {
        dispatch(onGetTrafficChart('today'))
    }, [dispatch])

    return (
        <React.Fragment>
            
                <Col lg={6}>
                    <Card>
                        <Card.Header className="d-flex align-items-center">
                            <h4 className="card-title mb-0 flex-grow-1">Sales by Traffic Source</h4>
                            <div className="flex-shrink-0">
                                <Dropdown className="card-header-dropdown">
                                    <Dropdown.Toggle as={CustomDropdownToggle} variant="a" id="dropdown-basic" className='text-reset dropdown-btn'>
                                        <i className="bi bi-three-dots-vertical"></i>
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu align="end">
                                        <Dropdown.Item href="#" onClick={() => onTrafficSource('today')}>Today</Dropdown.Item>
                                        <Dropdown.Item href="#" onClick={() => onTrafficSource('lastweek')}>Last Week</Dropdown.Item>
                                        <Dropdown.Item href="#" onClick={() => onTrafficSource('lastmonth')}>Last Month</Dropdown.Item>
                                        <Dropdown.Item href="#" onClick={() => onTrafficSource('year')}>Current Year</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>

                            </div>
                        </Card.Header>
                        <Card.Body>
                            <TrafficSource dataColors='["--tb-primary", "--tb-secondary", "--tb-danger", "--tb-warning"]' series={trafficData} />
                            <div className="mt-3 pt-2">
                                <h6>Traffic Sources:</h6>
                                <div className="d-flex mb-2 text-primary">
                                    <div className="flex-grow-1">
                                        <p className="text-truncate mb-0"><i className="bi bi-circle fs-xs align-baseline me-2"></i>Facebook </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <p className="mb-0">33.9%</p>
                                    </div>
                                </div>
                                <div className="d-flex mb-2 text-secondary">
                                    <div className="flex-grow-1">
                                        <p className="text-truncate mb-0"><i className="bi bi-circle fs-xs align-baseline me-2"></i>Instagram </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <p className="mb-0">23.0%</p>
                                    </div>
                                </div>
                                <div className="d-flex mb-2 text-danger">
                                    <div className="flex-grow-1">
                                        <p className="text-truncate mb-0"><i className="bi bi-circle fs-xs align-baseline me-2"></i>YouTube </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <p className="mb-0">25.3%</p>
                                    </div>
                                </div>
                                <div className="d-flex text-warning">
                                    <div className="flex-grow-1">
                                        <p className="text-truncate mb-0"><i className="bi bi-circle fs-xs align-baseline me-2"></i>Google Ads</p>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <p className="mb-0">17.8%</p>
                                    </div>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            
        </React.Fragment>
    )
}

export default SalesbyTrafficSource