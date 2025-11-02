import { widgetData } from 'Common/data/analyticsData'
import React from 'react'
import { Card, Col } from 'react-bootstrap'
import CountUp from 'react-countup'

const Widgets = () => {
  return (
    <React.Fragment>
        {(widgetData || []).map ((item:any, key:number) => (
            <Col xl={3} sm={6} key={key}>
                <Card>
                    <Card.Body >
                        <div className="avatar-sm float-end">
                            <div className={`avatar-title bg-${item.imgColor}-subtle text-${item.imgColor} rounded fs-3xl`}>
                                <i className={`bi bi-${item.img}`}></i>
                            </div>
                        </div>
                        <p className="fs-md text-muted mb-4">{item.name}</p>
                        <h4 className="mb-3"><CountUp className="counter-value" start={0} end={item.end} decimals={item.decimals} duration={3} suffix={item.suffix} /></h4>
                        <p className={`text-${item.color} mb-0`}><i className={`bi bi-${item.icon} me-1`}></i> {item.persent}% {item.duration}</p>
                    </Card.Body>
                </Card>
            </Col>
        ))}
    </React.Fragment>
  )
}

export default Widgets;