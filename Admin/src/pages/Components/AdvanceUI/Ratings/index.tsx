import React, { useState } from "react";
import { Card, Col, Container, Row, Table, Badge, Button } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import { BasicRaterExample, CustomMsgExample, OnHoverExample, RaterWithStepExample, ReadOnlyRaterExample, ResetRaterExample } from "./RatingsCode";
import { Rating } from "react-simple-star-rating";


const Ratings = () => {
    document.title = "Ratings | Judia - Admin & Dashboard Template";

    const [customize, setcustomize] = useState<number>(0)
    const [rating, setRating] = useState<number>(0)

    const handleRating = (rate: number) => {
        setRating(rate)
    }

    const handleReset = () => {
        setRating(0)
    }
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Advance UI" title="Ratings" />
                {/* Rater Js */}

                <Row>
                    <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-1">Rater Js</h4>
                                <p className="text-muted mb-0">Rater-js is a star rating widget for the browser. here are the various examples of rating shown below with variation.</p>
                            </Card.Header>

                            <Card.Body>
                                <div className="live-preview">
                                    <div className="table-responsive">
                                        <Table className="table align-middle mb-0">
                                            <thead>
                                                <tr>
                                                    <th scope="col">Title</th>
                                                    <th scope="col">Example</th>
                                                    <th scope="col">Description</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <th scope="row">Basic Rater</th>
                                                    <td>
                                                        <div id="basic-rater" dir="ltr">
                                                            <Rating
                                                                initialValue={3}
                                                                size={25}
                                                                allowFraction
                                                            />
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <BasicRaterExample />
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">Rater with Step</th>
                                                    <td>
                                                        <div id="rater-step" dir="ltr" >
                                                            <Rating
                                                                initialValue={1.5}
                                                                size={25}
                                                            />
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <RaterWithStepExample />
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">Custom Messages</th>
                                                    <td>
                                                        <div id="rater-message" dir="ltr">
                                                            <Rating
                                                                size={25}
                                                            />
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <CustomMsgExample />
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">Example with unlimited number of stars. readOnly option is set to true.</th>
                                                    <td>
                                                        <div id="rater-unlimitedstar" dir="ltr">
                                                            <Rating
                                                                size={20}
                                                                initialValue={5}
                                                                iconsCount={16}
                                                            />

                                                        </div>
                                                    </td>
                                                    <td>
                                                        <ReadOnlyRaterExample />
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <th scope="row">On Hover Event</th>
                                                    <td>
                                                        <div dir="ltr">
                                                            <div id="rater-onhover" className="align-middle d-inline" dir='ltr'>
                                                                <Rating
                                                                    size={25}
                                                                    initialValue={1}
                                                                    onPointerEnter={() => setcustomize(customize)}
                                                                />
                                                            </div>
                                                            <Badge bg="info" className="ratingnum align-middle ms-2">{customize + 1}</Badge>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <OnHoverExample />
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <th scope="row">Clear/Reset Rater</th>
                                                    <td>
                                                        <div dir="ltr">
                                                            <div id="raterreset" className="align-middle d-inline">

                                                                <Rating onClick={handleRating} initialValue={rating} size={25} />
                                                            </div>
                                                            <span className="clear-rating"></span>
                                                            <Button id="raterreset-button" variant='light' size="sm" className="ms-2" onClick={handleReset}>Reset</Button>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <ResetRaterExample />
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </Table>
                                    </div>
                                </div>

                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment >
    )
}

export default Ratings;