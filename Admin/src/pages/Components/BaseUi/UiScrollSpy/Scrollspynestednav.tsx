import React, { useState } from 'react';
import { Card, Col, Row } from 'react-bootstrap';

import dark from "assets/images/logo-dark.png";
import light from "assets/images/logo-light.png";

const Scrollspynestednav = () => {

    const [activeItem, setActiveItem] = useState<string>('dashboards');
    const handleActivation = (item: string) => setActiveItem(item);
    return (
        <React.Fragment>
            <Row>
                <Col lg={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Scrollspy with nested nav</h4>
                            <p className="text-muted mb-0">Use <code>data-bs-spy="scroll"</code> attribute. Scrollspy also works with nested nav. If a nested nav is active, its parents will also be active. Scroll the area next to the navbar and watch the active class change.</p>
                        </Card.Header>
                        <Card.Body>
                            <Row className="gy-4">
                                <Col xxl={3}>
                                    <nav id="navbar-examplenested" className="navbar navbar-light bg-light flex-column">
                                        <a className="navbar-brand mb-2" href="#!">
                                            <img src={dark} className="card-logo card-logo-dark" alt="logo dark" height="22" />
                                            <img src={light} className="card-logo card-logo-light" alt="logo light" height="22" />
                                        </a>
                                        <nav className="nav nav-pills flex-column p-3 w-100">
                                            <a className={`nav-link ${activeItem === "dashboards" ? "active" : ''}`} href="#item-1" onClick={() => handleActivation('dashboards')}><i className="ri-dashboard-2-line align-middle me-2 fs-lg"></i> <span>Dashboards</span></a>
                                            <nav className="nav nav-pills flex-column">
                                                <a className={`nav-link ${activeItem === "ecommerce" ? "active" : ''}`} href="#item-1-1" onClick={() => handleActivation('ecommerce')}><i className="ri-subtract-fill align-middle me-2 fs-base"></i> <span>Ecommerce</span></a>
                                                <a className={`nav-link ${activeItem === "analytics" ? "active" : ''}`} href="#item-1-2" onClick={() => handleActivation('analytics')}><i className="ri-subtract-fill align-middle me-2 fs-base"></i> <span>Analytics</span></a>
                                            </nav>
                                            <a className={`nav-link ${activeItem === "base UI" ? "active" : ''}`} href="#item-2" onClick={() => handleActivation('base UI')}><i className="ri-pencil-ruler-2-line align-middle me-2 fs-lg"></i> <span>Base UI</span></a>
                                            <a className={`nav-link ${activeItem === "apps" ? "active" : ''}`} href="#item-3" onClick={() => handleActivation('apps')}><i className="ri-apps-2-line align-middle me-2 fs-lg"></i> <span>Apps</span></a>
                                            <nav className="nav nav-pills flex-column">
                                                <a className={`nav-link ${activeItem === "chat" ? "active" : ''}`} href="#item-3-1" onClick={() => handleActivation('chat')}><i className="ri-subtract-fill align-middle me-2 fs-base"></i> <span>Chat</span></a>
                                                <a className={`nav-link ${activeItem === "email" ? "active" : ''}`} href="#item-3-2" onClick={() => handleActivation('email')}><i className="ri-subtract-fill align-middle me-2 fs-base"></i> <span>Email</span></a>
                                            </nav>
                                        </nav>
                                    </nav>
                                </Col>
                                <Col xxl={9}>
                                    <div data-bs-spy="scroll" data-bs-target="#navbar-examplenested" data-bs-offset="0" className="scrollspy-example-2">
                                        <div className="text-muted">
                                            <h5 id="item-1">Item 1</h5>
                                            <p>Ex consequat commodo adipisicing exercitation aute excepteur occaecat
                                                ullamco duis aliqua id magna ullamco eu. Do aute ipsum ipsum ullamco
                                                cillum consectetur ut et aute consectetur labore. Fugiat laborum
                                                incididunt tempor eu consequat enim dolore proident. Qui laborum do
                                                non excepteur nulla magna eiusmod consectetur in. Aliqua et aliqua
                                                officia quis et incididunt voluptate non anim reprehenderit
                                                adipisicing dolore ut consequat deserunt mollit dolore. Aliquip
                                                nulla enim veniam non fugiat id cupidatat nulla elit cupidatat
                                                commodo velit ut eiusmod cupidatat elit dolore.</p>
                                            <h5 id="item-1-1">Item 1-1</h5>
                                            <p>Amet tempor mollit aliquip pariatur excepteur commodo do ea cillum
                                                commodo Lorem et occaecat elit qui et. Aliquip labore ex ex esse
                                                voluptate occaecat Lorem ullamco deserunt. Aliqua cillum excepteur
                                                irure consequat id quis ea. Sit proident ullamco aute magna pariatur
                                                nostrud labore. Reprehenderit aliqua commodo eiusmod aliquip est do
                                                duis amet proident magna consectetur consequat eu commodo fugiat non
                                                quis. Enim aliquip exercitation ullamco adipisicing voluptate
                                                excepteur minim exercitation minim minim commodo adipisicing
                                                exercitation officia nisi adipisicing. Anim id duis qui consequat
                                                labore adipisicing sint dolor elit cillum anim et fugiat.</p>
                                            <h5 id="item-1-2">Item 1-2</h5>
                                            <p>Cillum nisi deserunt magna eiusmod qui eiusmod velit voluptate
                                                pariatur laborum sunt enim. Irure laboris mollit consequat
                                                incididunt sint et culpa culpa incididunt adipisicing magna magna
                                                occaecat. Nulla ipsum cillum eiusmod sint elit excepteur ea labore
                                                enim consectetur in labore anim. Proident ullamco ipsum esse elit ut
                                                Lorem eiusmod dolor et eiusmod. Anim occaecat nulla in non consequat
                                                eiusmod velit incididunt.</p>
                                            <h5 id="item-2">Item 2</h5>
                                            <p>Quis magna Lorem anim amet ipsum do mollit sit cillum voluptate ex
                                                nulla tempor. Laborum consequat non elit enim exercitation cillum
                                                aliqua consequat id aliqua. Esse ex consectetur mollit voluptate est
                                                in duis laboris ad sit ipsum anim Lorem. Incididunt veniam velit
                                                elit elit veniam Lorem aliqua quis ullamco deserunt sit enim elit
                                                aliqua esse irure. Laborum nisi sit est tempor laborum mollit labore
                                                officia laborum excepteur commodo non commodo dolor excepteur
                                                commodo. Ipsum fugiat ex est consectetur ipsum commodo tempor sunt
                                                in proident.</p>
                                            <h5 id="item-3">Item 3</h5>
                                            <p>Quis anim sit do amet fugiat dolor velit sit ea ea do reprehenderit
                                                culpa duis. Nostrud aliqua ipsum fugiat minim proident occaecat
                                                excepteur aliquip culpa aute tempor reprehenderit. Deserunt tempor
                                                mollit elit ex pariatur dolore velit fugiat mollit culpa irure
                                                ullamco est ex ullamco excepteur.</p>
                                            <h5 id="item-3-1">Item 3-1</h5>
                                            <p>Deserunt quis elit Lorem eiusmod amet enim enim amet minim Lorem
                                                proident nostrud. Ea id dolore anim exercitation aute fugiat labore
                                                voluptate cillum do laboris labore. Ex velit exercitation nisi enim
                                                labore reprehenderit labore nostrud ut ut. Esse officia sunt duis
                                                aliquip ullamco tempor eiusmod deserunt irure nostrud irure. Ullamco
                                                proident veniam laboris ea consectetur magna sunt ex exercitation
                                                aliquip minim enim culpa occaecat exercitation. Est tempor excepteur
                                                aliquip laborum consequat do deserunt laborum esse eiusmod irure
                                                proident ipsum esse qui.</p>
                                            <h5 id="item-3-2">Item 3-2</h5>
                                            <p>Labore sit culpa commodo elit adipisicing sit aliquip elit proident
                                                voluptate minim mollit nostrud aute reprehenderit do. Mollit
                                                excepteur eu Lorem ipsum anim commodo sint labore Lorem in
                                                exercitation velit incididunt. Occaecat consectetur nisi in occaecat
                                                proident minim enim sunt reprehenderit exercitation cupidatat et do
                                                officia. Aliquip consequat ad labore labore mollit ut amet. Sit
                                                pariatur tempor proident in veniam culpa aliqua excepteur elit magna
                                                fugiat eiusmod amet officia.</p>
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

export default Scrollspynestednav;