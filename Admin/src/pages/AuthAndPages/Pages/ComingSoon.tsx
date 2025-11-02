import React, { useEffect, useState } from 'react'
import ParticlesAuth from '../AuthanticationInner/ParticlesAuth'
import { Button, Card, Col, Form, Image, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom';
import img1 from 'assets/images/comingsoon.png'
import img2 from "assets/images/success-img.png"

const ComingSoon = () => {
    const [countDownBlock, setCountDownBlock] = useState(null);

    useEffect(() => {
        const countdownVal = new Date().getTime() + 15000;
        const countDownDate = new Date(countdownVal).getTime();

        const countDown = setInterval(() => {
            const currentTime = new Date().getTime();
            const distance = countDownDate - currentTime;
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            const countDownBlock: any = (

                <Card.Body className="p-sm-4">
                    <div id="countDownText">
                        <div className="mb-sm-5 pb-sm-0 pb-5 text-center">
                            <Image src={img1} alt="" height="110" className="move-animation" />
                        </div>
                        <div className="mb-5 text-center">
                            <h1>Coming Soon</h1>
                        </div>
                        <Row className="justify-content-center mt-5">
                            <Col lg={10}>
                                <div data-countdown="Oct 30, 2024" className="countdownlist">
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
                            </Col>
                        </Row>

                        <div className="mt-5 text-center">
                            <h4>Get notified when we launch</h4>
                            <p className="text-muted">Don't worry we will not spam you 😊</p>
                        </div>

                        <Form action="/#">
                            <div className="countdown-input-subscribe mx-auto mt-4">
                                <Form.Control type="email" placeholder="Enter your email address" required />
                                <Button className="btn btn-primary" type="submit" id="button-email">
                                    Send<i className="ri-send-plane-2-fill align-bottom ms-2"></i>
                                </Button>
                            </div>
                        </Form>
                    </div>
                </Card.Body>


            );
            if (distance < 0) {
                clearInterval(countDown);
                const successBlock: any = (


                    <Card.Body className='p-sm-4'>
                        <div id="countDownText">
                            <div className="text-center">
                                <Image src={img2} alt="" height="120" />
                                <div className="mt-5">
                                    <h4>We've Launched our new website</h4>
                                    <p className="text-muted">Click the below button to visit our website.</p>
                                </div>
                                <Link to="/index" className="btn btn-primary icon-link">Back to Home <i className="bi bi-arrow-right"></i></Link>
                            </div>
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
    document.title = "Coming Soon | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <ParticlesAuth>
                <Col xxl={6} className="mx-auto align-self-center">
                    <Card className="mb-0 border-0 shadow-none mb-0">
                        {countDownBlock}
                    </Card>
                </Col>
            </ParticlesAuth>
        </React.Fragment>
    )
}

export default ComingSoon