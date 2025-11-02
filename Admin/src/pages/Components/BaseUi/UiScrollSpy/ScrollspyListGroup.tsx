import React, { useState } from 'react';
import { Card, Col, Row } from 'react-bootstrap';

const ScrollspyListGroup = () => {

    const [activeItem, setActiveItem] = useState<string>('Item 1');
    const handleActivation = (item: string) => setActiveItem(item);
    return (
        <React.Fragment>
            <Row>
                <Col lg={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Scrollspy with list-group</h4>
                            <p className="text-muted mb-0">Use <code>data-bs-spy="scroll"</code> attribute. Scrollspy also works with the list-group. Scroll the area next to the list group and watch the active class change.</p>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-4">
                                <Col xxl={3}>
                                    <div id="list-example" className="list-group">
                                        <a className={`list-group-item list-group-item-action ${activeItem === "Item 1" ? "active" : ''}`} href="#list-item-1" onClick={() => handleActivation('Item 1')}>Item 1</a>
                                        <a className={`list-group-item list-group-item-action ${activeItem === "Item 2" ? "active" : ''}`} href="#list-item-2" onClick={() => handleActivation('Item 2')}>Item 2</a>
                                        <a className={`list-group-item list-group-item-action ${activeItem === "Item 3" ? "active" : ''}`} href="#list-item-3" onClick={() => handleActivation('Item 3')}>Item 3</a>
                                        <a className={`list-group-item list-group-item-action ${activeItem === "Item 4" ? "active" : ''}`} href="#list-item-4" onClick={() => handleActivation('Item 4')}>Item 4</a>
                                    </div>
                                </Col>
                                <Col xxl={9}>
                                    <div data-bs-spy="scroll" data-bs-target="#list-example" data-bs-offset="0" className="scrollspy-example mt-0">
                                        <div className="text-muted">
                                            <h5 id="list-item-1">Item 1</h5>
                                            <p>Ex consequat commodo adipisicing exercitation aute excepteur occaecat ullamco duis aliqua id magna ullamco eu. Do aute ipsum ipsum ullamco cillum consectetur ut et aute consectetur labore. Fugiat laborum incididunt tempor eu consequat enim dolore proident. Qui laborum do non excepteur nulla magna eiusmod consectetur in. Aliqua et aliqua officia quis et incididunt voluptate non anim reprehenderit adipisicing dolore ut consequat deserunt mollit dolore. Aliquip nulla enim veniam non fugiat id cupidatat nulla elit cupidatat commodo velit ut eiusmod cupidatat elit dolore.</p>
                                            <h5 id="list-item-2">Item 2</h5>
                                            <p>Quis magna Lorem anim amet ipsum do mollit sit cillum voluptate ex nulla tempor. Laborum consequat non elit enim exercitation cillum aliqua consequat id aliqua. Esse ex consectetur mollit voluptate est in duis laboris ad sit ipsum anim Lorem. Incididunt veniam velit elit elit veniam Lorem aliqua quis ullamco deserunt sit enim elit aliqua esse irure. Laborum nisi sit est tempor laborum mollit labore officia laborum excepteur commodo non commodo dolor excepteur commodo. Ipsum fugiat ex est consectetur ipsum commodo tempor sunt in proident.</p>
                                            <h5 id="list-item-3">Item 3</h5>
                                            <p>Quis anim sit do amet fugiat dolor velit sit ea ea do reprehenderit culpa duis. Nostrud aliqua ipsum fugiat minim proident occaecat excepteur aliquip culpa aute tempor reprehenderit. Deserunt tempor mollit elit ex pariatur dolore velit fugiat mollit culpa irure ullamco est ex ullamco excepteur.</p>
                                            <h5 id="list-item-4">Item 4</h5>
                                            <p>Quis anim sit do amet fugiat dolor velit sit ea ea do reprehenderit culpa duis. Nostrud aliqua ipsum fugiat minim proident occaecat excepteur aliquip culpa aute tempor reprehenderit. Deserunt tempor mollit elit ex pariatur dolore velit fugiat mollit culpa irure ullamco est ex ullamco excepteur.</p>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default ScrollspyListGroup;