import { Price1 } from 'Common/data'
import React from 'react'
import { Card, Col } from 'react-bootstrap'

const Widgets = () => {
    return (
        <React.Fragment>
            {(Price1 || []).map((item: any, key: number) => (
                <Col xxl={3} md={6} key={key}>
                    <Card className={`${item.cardcolor}`}>
                        <div className="position-absolute top-0 end-0">
                            <svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns-xlink="http://www.w3.org/1999/xlink" width="350" height="200" preserveAspectRatio="none" viewBox="0 0 350 200">
                                <g mask="url(&quot;#SvgjsMask1044&quot;)" fill="none">
                                    <path d="M385.59 13.35C356.64 14.32 333.88 59.69 279.23 59.35 224.58 59.01 208.1-30.2 172.87-37" style={{
                                        stroke: 'rgba(var(--tb-primary-rgb), 0.1)',
                                    }} strokeWidth="2"></path>
                                    <path d="M397.1 120.72C352.81 118.98 323.8 49.73 235.97 46.72 148.15 43.71 118.4-18.41 74.85-19.7" style={{
                                        stroke: 'rgba(var(--tb-primary-rgb), 0.1)',
                                    }} strokeWidth="2"></path>
                                    <path d="M353.25 33.52C326.55 35.03 307.47 83.9 258.67 83.52 209.87 83.14 197.14-6.35 164.09-14.66" style={{
                                        stroke: 'rgba(var(--tb-primary-rgb), 0.1)',
                                    }} strokeWidth="2"></path>
                                    <path d="M385.3 171.91C344.67 169.99 308.53 110.04 239.41 99.91 170.28 89.78 195.34 10.2 166.46-1.88" style={{
                                        stroke: 'rgba(var(--tb-primary-rgb), 0.1)',
                                    }} strokeWidth="2"></path>
                                    <path d="M360.8 147.25C313.76 146.8 258.96 103.74 179.4 97.25 99.84 90.76 123.43-6.99 88.7-19.8" style={{
                                        stroke: 'rgba(var(--tb-primary-rgb), 0.1)',
                                    }} strokeWidth="2"></path>
                                </g>
                                <defs>
                                    <mask id="SvgjsMask1044">
                                        <rect width="350" height="200" fill="#ffffff"></rect>
                                    </mask>
                                </defs>
                            </svg>
                        </div>
                        <div className="card-body position-relative">
                            <h6 className={`fs-lg ${item.textcolor}`}>{item.title}</h6>

                            <p className={`${item.textcolor1} mb-4 pb-1`}>{item.name}</p>

                            <h3 className={`mb-3 ${item.textcolor}`}>${item.price}</h3>
                            
                                <button className={`btn btn-${item.btncolor} w-100`}>{item.btname}</button>
                                
                               
                           

                        </div>
                    </Card>
                </Col>
            ))}
        </React.Fragment>
    )
}

export default Widgets