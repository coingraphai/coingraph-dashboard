import React, { useEffect } from 'react'
import { Card, Col, Dropdown } from 'react-bootstrap'
import { SalesFunnelChart } from './Charts'
import { useDispatch, useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import {getSalesFunnelChart as onGetSalesFunnelChart} from '../../../slices/dashboardAnalytics/thunk'
import CustomDropdownToggle from 'Common/CustomDropdownToggle';

const SalesFunnel = () => {
    const dispatch = useDispatch<any>();

    const selectDashboardData = createSelector(
        (state: any) => state.DashboardAnalytics,
        (state) => ({
            funnelData : state.funnelData,
        })
    );

    // Inside your component
    const { funnelData } = useSelector(selectDashboardData);

    const onSalesFunnel = (chartType: any) => {

        dispatch(onGetSalesFunnelChart(chartType))
    }

    useEffect(() => {
        dispatch(onGetSalesFunnelChart('thisYear'))
    }, [dispatch])
    return (
        <React.Fragment>
            <Col xl={4} lg={6}>
                <Card className="card-height-100">
                    <Card.Header className="d-flex">
                        <h5 className="card-title mb-0 flex-grow-1">Sales Funnel</h5>
                        <div className="flex-shrink-0">
                            <Dropdown className="card-header-dropdown">
                                <Dropdown.Toggle as={CustomDropdownToggle} className="text-reset dropdown-btn">
                                    <span className="text-muted fs-lg">
                                        <i className="bi bi-three-dots-vertical"></i>
                                    </span>
                                </Dropdown.Toggle>

                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#" onClick={() => onSalesFunnel('thisYear')}>This Years</Dropdown.Item>
                                    <Dropdown.Item href="#" onClick={() => onSalesFunnel('lastYear')}>Last Years</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <SalesFunnelChart dataColors='["--tb-primary", "--tb-success", "--tb-warning", "--tb-danger", "--tb-info"]' series={funnelData}/>
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default SalesFunnel