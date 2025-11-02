import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Container } from 'react-bootstrap'
import DefaultPaginationDynamic from './DefaultPaginationDynamic'
import FractionCustomProgress from './FractionCustomProgress'
import ScrollbarVerticalMousewheel from './ScrollbarVerticalMousewheel'
import FadeCreativeFlip from './FadeCreativeFlip'
import Coverflow from './Coverflow'
import Responsive from './Responsive'

const SwiperSlide = () => {

  document.title="Swiper Slider | Judia - Admin & Dashboard Template"
  
  return (
    <React.Fragment>
        <Container fluid={true}>
            <BreadCrumb iscustombreadcrumb={true} title='Swiper Slider' pageTitle='Advance UI' isCustomizer={true} />

            {/* Default */}
            <DefaultPaginationDynamic />

            {/* Pagination */}
            <FractionCustomProgress />

            {/* Scroll, Verticle and Mousewheel */}
            <ScrollbarVerticalMousewheel />

            {/* Effect */}
            <FadeCreativeFlip />

            {/* Coverflow */}
            <Coverflow />

            {/* Responsive */}
            <Responsive />

        </Container>
    </React.Fragment>
  )
}

export default SwiperSlide
