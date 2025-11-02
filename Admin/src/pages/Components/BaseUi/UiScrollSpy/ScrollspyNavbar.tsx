import React, { useState } from 'react';
import { Card, Col, Row, Navbar, Nav, Dropdown } from 'react-bootstrap';

import dark from "assets/images/logo-dark.png";
import light from "assets/images/logo-light.png";

const ScrollspyNavbar = () => {

    const [activeItem, setActiveItem] = useState<string>('fat');
    const handleActivation = (item: string) => setActiveItem(item);
    return (
        <React.Fragment>
            <Row>
                <Col lg={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-1">Scrollspy in Navbar</h4>
                            <p className="text-muted mb-0">Use <code>data-bs-spy="scroll"</code> attribute to update links in a navigation list based on the current scroll position. Scroll the area below the navbar and watch the active class change.</p>
                        </Card.Header>
                        <Card.Body>
                            <nav id="navbar-example" className="navbar navbar-light bg-light px-3">
                                <Navbar.Brand className="mb-2 mb-sm-0" href="#">
                                    <img src={dark} className="card-logo card-logo-dark" alt="logo dark" height="22" />
                                    <img src={light} className="card-logo card-logo-light" alt="logo light" height="22" />
                                </Navbar.Brand>
                                <Nav as="ul" className="nav-pills nav">
                                    <li className="nav-item">
                                        <Nav.Link className={`${activeItem === 'fat' ? 'active' : ''}`} href="#fat" onClick={() => handleActivation('fat')}>@fat</Nav.Link>
                                    </li>
                                    <li className="nav-item">
                                        <Nav.Link className={`${activeItem === 'mdo' ? 'active' : ''}`} href="#mdo" onClick={() => handleActivation('mdo')}>@mdo</Nav.Link>
                                    </li>
                                    <Dropdown as="li" className="nav-item" onClick={() => handleActivation('dropdown')}>
                                        <Dropdown.Toggle as="a" className={`nav-link ${activeItem === 'dropdown' ? 'active' : ''}`} href="#" >Dropdown</Dropdown.Toggle>
                                        <Dropdown.Menu className="dropdown-menu-end">
                                            <Dropdown.Item href="#one">one</Dropdown.Item>
                                            <Dropdown.Item href="#two">two</Dropdown.Item>
                                            <Dropdown.Divider role="separator"></Dropdown.Divider>
                                            <Dropdown.Item href="#three">three</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </Nav>
                            </nav>
                            <div data-bs-spy="scroll" data-bs-target="#navbar-example" className="scrollspy-example p-2" data-bs-offset="8">
                                <div className="text-muted">
                                    <h5 id="fat">@fat</h5>
                                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
                                        praesentium voluptatum deleniti atque corrupti quos dolores et quas
                                        molestias excepturi sint occaecati cupiditate non provident, similique
                                        sunt in culpa qui officia deserunt mollitia animi, id est laborum et
                                        dolorum fuga.</p>
                                    <h5 id="mdo">@mdo</h5>
                                    <p>Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil
                                        impedit quo minus id quod maxime placeat facere possimus, omnis voluptas
                                        assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et
                                        aut officiis debitis aut rerum necessitatibus saepe eveniet ut et
                                        voluptates repudiandae sint et molestiae non recusandae., sed quia non
                                        numquam eius modi tempora incidunt ut labore et dolore magnam aliquam
                                        quaerat voluptatem.</p>
                                    <h5 id="one">one</h5>
                                    <p>Ad leggings keytar, brunch id art party dolor labore. Pitchfork yr enim
                                        lo-fi before they sold out qui. Tumblr farm-to-table bicycle rights
                                        whatever. Anim keffiyeh carles cardigan. Velit seitan mcsweeney's photo
                                        booth 3 wolf moon irure. Cosby sweater lomo jean shorts, williamsburg
                                        hoodie minim qui you probably haven't heard of them et cardigan trust
                                        fund culpa biodiesel wes anderson aesthetic. Nihil tattooed accusamus,
                                        cred irony biodiesel keffiyeh artisan ullamco consequat.</p>
                                    <h5 id="two">two</h5>
                                    <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
                                        consectetur, adipisci velit, sed quia non numquam eius modi tempora
                                        incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim
                                        ad minima veniam.</p>
                                    <h5 id="three">three</h5>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                                        accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab
                                        illo inventore veritatis et quasi architecto beatae vitae dicta sunt
                                        explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
                                        odit aut fugit</p>
                                    <p>Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis
                                        suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur autem vel
                                        eum iure reprehenderit qui in ea voluptate velit esse quam nihil
                                        molestiae consequatur, vel illum qui dolorem eum</p>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    )
}

export default ScrollspyNavbar;