import React from 'react'
import { Carousel, Image } from 'react-bootstrap';

// Import Images
import img1 from '../../../../assets/images/small/img-1.jpg'
import img2 from '../../../../assets/images/small/img-2.jpg'
import img3 from '../../../../assets/images/small/img-3.jpg'
import img10 from '../../../../assets/images/small/img-10.jpg'
import img11 from '../../../../assets/images/small/img-11.jpg'
import img12 from '../../../../assets/images/small/img-12.jpg'

const CrossfadeAnimation = () => {
    return (
        <Carousel fade={true}>
            <Carousel.Item>
                <Image
                    className="d-block w-100"
                    src={img1}
                    alt="First slide"
                />
            </Carousel.Item>
            <Carousel.Item>
                <Image
                    className="d-block w-100"
                    src={img2}
                    alt="Second slide"
                />
            </Carousel.Item>
            <Carousel.Item>
                <Image
                    className="d-block w-100"
                    src={img3}
                    alt="Third slide"
                />
            </Carousel.Item>
        </Carousel>
    );
};


const IndividualInterval = () => {
    return (
        <Carousel indicators={false}>
            <Carousel.Item interval={1000}>
                <Image
                    className="d-block w-100"
                    src={img10}
                    alt="First slide"
                />
            </Carousel.Item>
            <Carousel.Item interval={2000}>
                <Image
                    className="d-block w-100"
                    src={img11}
                    alt="Second slide"
                />
            </Carousel.Item>
            <Carousel.Item>
                <Image
                    className="d-block w-100"
                    src={img12}
                    alt="Third slide"
                />
            </Carousel.Item>
        </Carousel>
    );
};

export { CrossfadeAnimation, IndividualInterval };