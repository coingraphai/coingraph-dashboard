import React, { useEffect, useState } from 'react'
import { Card, Col, Image, Row } from 'react-bootstrap'
import { RevenueChart } from './Charts'
import img1 from 'assets/images/comingsoon.png'
import launch from 'assets/images/launch.gif'
import { Link } from 'react-router-dom';
import RealTimeSale from './RealTimeSale'
import SalesbyTrafficSource from './SalesbyTrafficSource'
import BestSellingProduct from './BestSellingProduct'

const Revenue = () => {


    // launch product

    const [countDownBlock, setCountDownBlock] = useState(null);

    useEffect(() => {
        const countdownVal = new Date().getTime() + 10000;
        const countDownDate = new Date(countdownVal).getTime();

        const countDown = setInterval(() => {
            const currentTime = new Date().getTime();
            const distance = countDownDate - currentTime;
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            const countDownBlock: any = (


                <Card.Body >

                    <h5 className="text-white">Product Launch</h5>
                    <p className="text-white text-opacity-75 mb-0">The product is going to Launch</p>
                    <Image src={launch} alt="" className="img-fluid mx-auto d-block" />
                    <div data-countdown="Oct 30, 2023" className="launch-widgets text-white">


                        <div className="countdownlist-item">
                            <div className="count-title">Days</div>
                            <div className="count-num">{days}</div>
                        </div>
                        <div className="countdownlist-item">
                            <div className="count-title">Hours</div >
                            <div className="count-num">{hours}</div>
                        </div>
                        <div className="countdownlist-item">
                            <div className="count-title">Minutes</div>
                            <div className="count-num">{minutes}</div>
                        </div>
                        <div className="countdownlist-item">
                            <div className="count-title">Seconds</div>
                            <div className="count-num">{seconds}</div>
                        </div>

                    </div>

                </Card.Body>

            );
            if (distance < 0) {
                clearInterval(countDown);
                const successBlock: any = (


                    <Card.Body className='text-center'>

                        <div>
                            <div className="my-5 pt-3">
                                <Image src={img1} alt="" style={{ maxHeight: "181px" }} />
                            </div>
                            <h5 className="text-white pt-4 text-xl">We've Launched your Product</h5>
                            <p className="text-white text-opacity-50">Click the below button to view your product.</p>
                            <Link to="/dashboard" className="text-white icon-link icon-link-hover mt-1">View Product <i className="bi bi-arrow-right"></i></Link>
                        </div>
                    </Card.Body>


                );
                setCountDownBlock(successBlock);
            } else {
                setCountDownBlock(countDownBlock);
            }
        }, 1000);

        return () => clearInterval(countDown);
    }, []);

    return (
        <React.Fragment>
            <Row>
                <Col xl={8}>
                    <Card id="chart">
                        <Card.Header className="border-0 align-items-center d-flex">
                            <h4 className="card-title mb-0 flex-grow-1">Revenue Overview</h4>
                            <div className="toolbar d-flex gap-1">
                                <button id="one_month" type="button" className="btn btn-sm btn-subtle-secondary">1M</button>
                                <button id="three_months" type="button" className="btn btn-sm btn-subtle-secondary">3M</button>
                                <button id="six_months" type="button" className="btn btn-sm btn-subtle-secondary active" >6M</button>
                                <button id="all" type="button" className="btn btn-sm btn-subtle-secondary" >ALL</button>
                            </div>
                        </Card.Header>

                        <Card.Body className=" ps-1">
                            <div>

                                <RevenueChart dataColors='["--tb-primary", "--tb-info"]' />
                            </div>
                        </Card.Body>
                    </Card>
                    <Row>
                        <SalesbyTrafficSource />
                        <BestSellingProduct />
                    </Row>
                </Col>

                <Col xl={4}>
                    <Card className="bg-dark text-white ecommerce-widget" id="countDownText">
                        {countDownBlock}
                    </Card>
                    <RealTimeSale />
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default Revenue