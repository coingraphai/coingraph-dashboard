import React, { useEffect } from 'react'
import { Card, Col, Dropdown, Row } from 'react-bootstrap'
import { RealTime } from './Charts'
import { useDispatch, useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import { getRealChart as onGetRealChart } from '../../../slices/thunk';
import CustomDropdownToggle from 'Common/CustomDropdownToggle';

const RealTimeSale = () => {
  const dispatch = useDispatch<any>();

  const selectDashboardData = createSelector(
    (state: any) => state.DashboardEcommerce,
    (state) => ({
      realData : state.realData
    })
  );

  // Inside your component
  const { realData }: any = useSelector(selectDashboardData);


  const onRealTime = (chartType: any) => {

    dispatch(onGetRealChart(chartType))
  }

  useEffect(() => {
    dispatch(onGetRealChart('today'))
  }, [dispatch])
  return (
    <React.Fragment>
      <Card>
        <div className="card-header d-flex">
          <h4 className="card-title mb-0 flex-grow-1">Real Time Sales</h4>
          <div className="dropdown card-header-dropdown float-end">
            <Dropdown>
              <Dropdown.Toggle variant="a" id="dropdown-basic" className='text-reset dropdown-btn' as={CustomDropdownToggle}>
                <i className="bi bi-three-dots-vertical"></i>
              </Dropdown.Toggle>

              <Dropdown.Menu align="end">
                <Dropdown.Item href="#" onClick={() => onRealTime('today')}>Today</Dropdown.Item>
                <Dropdown.Item href="#" onClick={() => onRealTime('lastweek')}>Last Week</Dropdown.Item>
                <Dropdown.Item href="#" onClick={() => onRealTime('lastmonth')}>Last Month</Dropdown.Item>
                <Dropdown.Item href="#" onClick={() => onRealTime('year')}>Current Year</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div>
        <Card.Body>
          <Row className="mb-3">
            <Col lg={6}>
              <h5>$10,872.32</h5>
              <p className="text-muted fs-sm mb-0"><i className="bi bi-circle-fill fs-3xs align-middle me-1 text-info"></i> Avg. Sales Per day</p>
            </Col>
            <Col lg={6}>
              <h5>$2,493.84</h5>
              <p className="text-muted fs-sm mb-0"><i className="bi bi-circle-fill fs-3xs align-middle me-1 text-primary"></i> Avg. Sales Per day</p>
            </Col>
          </Row>
          <RealTime dataColors='["--tb-info", "--tb-primary"]' series={realData} />
        </Card.Body>
      </Card>
    </React.Fragment>
  )
}

export default RealTimeSale