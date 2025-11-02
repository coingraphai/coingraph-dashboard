import React from 'react'
import { Card, Col, Image, Row } from 'react-bootstrap'
// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import "swiper/css/effect-fade";
import "swiper/css/effect-flip";
import { Pagination, Scrollbar, Mousewheel, Autoplay } from "swiper/modules";

// Import Images
import img1 from "assets/images/small/img-1.jpg";
import img3 from "assets/images/small/img-3.jpg";
import img4 from "assets/images/small/img-4.jpg";
import img5 from "assets/images/small/img-5.jpg";
import img8 from "assets/images/small/img-8.jpg";
import img9 from "assets/images/small/img-9.jpg";
import img10 from "assets/images/small/img-10.jpg";
import img11 from "assets/images/small/img-11.jpg";
import img12 from "assets/images/small/img-12.jpg";

const ScrollbarVerticalMousewheel = () => {

    return (
        <React.Fragment>
            <Row>
                <Col xl={4} lg={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Scrollbar Swiper</h4>
                            <p className="text-muted mb-0">Use <code>pagination-scrollbar-swiper</code> class to set a swiper with scrollbar pagination.</p>
                        </Card.Header>
                        <Card.Body>

                            <Swiper scrollbar={{ hide: true, }} modules={[Scrollbar, Autoplay]} loop={true} autoplay={{ delay: 2500, disableOnInteraction: false }} className="mySwiper swiper pagination-scrollbar-swiper rounded">
                                <div className="swiper-wrapper">
                                    <SwiperSlide><Image src={img8} alt="" className="img-fluid" /></SwiperSlide>
                                    <SwiperSlide><Image src={img9} alt="" className="img-fluid" /></SwiperSlide>
                                    <SwiperSlide><Image src={img10} alt="" className="img-fluid" /></SwiperSlide>
                                </div>
                            </Swiper>

                        </Card.Body>
                    </Card>
                </Col>

                <Col xl={4} lg={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Vertical Swiper</h4>
                            <p className="text-muted mb-0">Use <code>vertical-swiper</code> class to set a vertical swiper.</p>
                        </Card.Header>
                        <Card.Body>

                            <Swiper direction={"vertical"} pagination={{ clickable: true }} modules={[Pagination, Autoplay]} loop={true} autoplay={{ delay: 2500, disableOnInteraction: false }} className="mySwiper swiper vertical-swiper rounded" style={{ height: "324px" }}>
                                <div className="swiper-wrapper">
                                    <SwiperSlide><Image src={img11} alt="" className="img-fluid" /></SwiperSlide>
                                    <SwiperSlide><Image src={img12} alt="" className="img-fluid" /></SwiperSlide>
                                    <SwiperSlide><Image src={img1} alt="" className="img-fluid" /></SwiperSlide>
                                </div>
                            </Swiper>

                        </Card.Body>
                    </Card>
                </Col>

                <Col xl={4} lg={6}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Mousewheel Control Swiper</h4>
                            <p className="text-muted mb-0">Use <code>mousewheel-control-swiper</code> class to set a swiper with mousewheel scroll.</p>
                        </Card.Header>
                        <Card.Body>

                            <Swiper direction={"vertical"} slidesPerView={1} spaceBetween={30} mousewheel={true}
                                pagination={{
                                    clickable: true,
                                }} modules={[Mousewheel, Pagination, Autoplay]} loop={true} autoplay={{ delay: 2500, disableOnInteraction: false }} className="mySwiper mousewheel-control-swiper rounded" style={{ height: "324px" }} >
                                <div className="swiper-wrapper">
                                    <SwiperSlide><Image src={img3} alt="" className="img-fluid" /></SwiperSlide>
                                    <SwiperSlide><Image src={img4} alt="" className="img-fluid" /></SwiperSlide>
                                    <SwiperSlide><Image src={img5} alt="" className="img-fluid" /></SwiperSlide>
                                </div>
                            </Swiper>

                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default ScrollbarVerticalMousewheel