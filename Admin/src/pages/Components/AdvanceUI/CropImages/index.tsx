import BreadCrumb from 'Common/BreadCrumb'
import React, { useEffect, useRef } from 'react'
import { Button, Card, Col, Container, Row } from 'react-bootstrap'

import small1 from "assets/images/small/img-1.jpg"
import Cropper from 'cropperjs'
import 'cropperjs/dist/cropper.css';

const CropperImage = () => {

    document.title = "Crop Images | Judia - Admin & Dashboard Template";

    const aspectRatioImageRef = useRef(null);
    const roundImageRef = useRef(null);
    const customizeImagesRef = useRef(null);

    useEffect(() => {
        if (aspectRatioImageRef.current) {
            new Cropper(aspectRatioImageRef.current, {
                aspectRatio: 16 / 9,
                viewMode: 1,
                guides: true,
                background: false,
                autoCropArea: 1,
            });
        }

        if (roundImageRef.current) {
            new Cropper(roundImageRef.current, {
                viewMode: 1,
                dragMode: 'move',
                aspectRatio: 1,
                restore: false,
                guides: false,
                center: false,
                highlight: false,
                cropBoxMovable: false,
                cropBoxResizable: false,
                toggleDragModeOnDblclick: false,
            });
        }

        if (customizeImagesRef.current) {
            new Cropper(customizeImagesRef.current, {
                aspectRatio: NaN,
                viewMode: 1,
                dragMode: 'move',
                autoCropArea: 0.5,
                restore: false,
                guides: false,
                center: false,
                highlight: false,
                cropBoxMovable: false,
                cropBoxResizable: false,
                toggleDragModeOnDblclick: false,
            });
        }
    }, []);

 

    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb iscustombreadcrumb={true} title='Crop Images' pageTitle='Advance UI' isCustomizer={true} />
                <Row>
                    <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Cropper with a range of aspect ratio</h4>
                            </Card.Header>
                            <Card.Body>
                                <div>
                                    <img
                                        ref={aspectRatioImageRef}
                                        src={small1}
                                        alt="crop"
                                        className="img-fluid"
                                    />
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-0">Crop a round image</h4>
                            </Card.Header>
                            <Card.Body>
                                <div className="crop-rounded">
                                    <img
                                        ref={roundImageRef}
                                        src={small1}
                                        alt="crop"
                                        className="img-fluid"
                                    />
                                    <h5 className="fs-lg mt-4">Crop Images Result</h5>
                                    <Button type="button" variant="primary" id="cropButtonResult" 
                                    // onClick={handleCropResult}
                                    >
                                        <i className="bi bi-crop align-middle me-1"></i> Crop
                                    </Button>
                                    <div id="resultRoundImages"></div>
                                </div>
                            </Card.Body>
                        </Card>
                        <Card>
                            <Card.Header>
                                <h6 className="card-title mb-0">Customize preview for Cropper</h6>
                            </Card.Header>
                            <Card.Body>
                                <Row className="g-3">
                                    <Col col={5}>
                                        <img
                                            ref={customizeImagesRef}
                                            src={small1}
                                            alt="crop"
                                            className="img-fluid"
                                        />
                                    </Col>
                                    <Col col={3}>
                                        <div className="preview overflow-hidden"></div>
                                    </Col>
                                    <Col col={2}>
                                        <div className="preview overflow-hidden"></div>
                                    </Col>
                                    <Col col={1}>
                                        <div className="preview overflow-hidden"></div>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment>
    )
}

export default CropperImage