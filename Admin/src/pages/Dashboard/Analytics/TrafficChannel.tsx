import React, { useEffect } from 'react'
import { Card, Col, Dropdown } from 'react-bootstrap'
import CustomDropdownToggle from 'Common/CustomDropdownToggle';
import { TrafficChart } from './trafficchart';
import { useDispatch, useSelector } from 'react-redux';
import { getTrafficChannel as onGetTrafficChannel } from '../../../slices/thunk';
import { createSelector } from 'reselect';

const TrafficChannel = () => {

    const dispatch = useDispatch<any>()

    const selectChart = createSelector(
        (state: any) => state.DahsboardTrafficChannel,
        (state: any) => ({
            trafficChannel: state.trafficChannel,
        })
    )

    const { trafficChannel } = useSelector(selectChart);

    useEffect(() => {
        dispatch(onGetTrafficChannel("CurrentYear"))
    }, [dispatch])

    const handleChart = (chartType: any) => {
        dispatch(onGetTrafficChannel(chartType))
    }
    return (
        <React.Fragment>
            <Col xl={4}>
                <Card className="card-height-100">
                    <Card.Header className="d-flex">
                        <h5 className="card-title mb-0 flex-grow-1">Traffic Channel</h5>
                        <div className="flex-shrink-0">
                            <Dropdown className="card-header-dropdown">
                                <Dropdown.Toggle as={CustomDropdownToggle} className="text-reset dropdown-btn">
                                    <span className="text-muted fs-lg">
                                        <i className="bi bi-three-dots-vertical"></i>
                                    </span>
                                </Dropdown.Toggle>
                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#" onClick={() => handleChart("CurrentYear")}>Current Years</Dropdown.Item>
                                    <Dropdown.Item href="#" onClick={() => handleChart("LastYear")}>Last Years</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <TrafficChart series={trafficChannel} dataColors='["--tb-primary", "--tb-info"]' />
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default TrafficChannel