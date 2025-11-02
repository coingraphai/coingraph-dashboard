import React from 'react'
import { Button, Card, Dropdown, Row } from 'react-bootstrap'

import btc from "assets/images/svg/crypto-icons/btc.svg"
import { minichat } from 'Common/data'
import SimpleBar from 'simplebar-react'

const RightSide = () => {
    return (
        <React.Fragment>
            <Card>
                <Card.Body>
                    <div className="text-center">
                        <img src={btc} alt="" className="avatar-sm" />
                        <div className="mt-3">
                            <h6 className="fs-lg mb-1">Bitcoin (BTC)</h6>
                            <p className="text-muted">1 BTC = 626,391.00 USD</p>
                        </div>
                    </div>
                    <p className="text-muted mb-2">
                        Bitcoin is a protocol which implements a highly available, public, permanent, and decentralized ledger. In order to add to the ledger, a user must prove they control an entry in the ledger.
                    </p>
                    <p className="text-muted">
                        Bitcoin cannot be considered a safe investment, though it can offer high returns. As for its legality, bitcoin is legal in many places, but it is illegal in several countries, including China, and more governments are considering making its use illegal.
                    </p>
                    <a href="#!" className="icon-link icon-link-hover">
                        Read More <i className="bi bi-arrow-right align-middle"></i>
                    </a>
                </Card.Body>
            </Card>

            <Card className="overflow-hidden">
                <Card.Header className="align-items-center d-flex bg-primary-subtle text-primary p-3">
                    <div className="flex-grow-1">
                        <h5 className="card-title text-primary-emphasis profile-username">24*7 Support</h5>
                        <p className="mb-0 lh-1">Active</p>
                    </div>
                    <div className="flex-shrink-0">
                        <div className="mt-n1">
                            <a href="#!" className="btn btn-icon btn-info btn-sm">
                                <i className="bi bi-three-dots-vertical"></i>
                            </a>
                        </div>
                    </div>
                </Card.Header>
                <Card.Body className="p-0">
                    <div>
                        <SimpleBar className="chat-conversation p-3"  style={{ height: '300px' }}>
                            <ul className="list-unstyled chat-conversation-list chat-sm" id="users-conversation">
                                {
                                    minichat.map((item: any, idx: any) => (
                                        <li className={`chat-list ${item.dir}`} key={idx}>
                                            <div className="conversation-list">
                                                {
                                                    item.pic ?
                                                    <div className="chat-avatar">
                                                        <img src={item.pic} alt="" />
                                                    </div>
                                                    : ""
                                                }
                                                <div className="user-chat-content">
                                                    <div className="ctext-wrap">
                                                        <div className="ctext-wrap-content">
                                                            <p className="mb-0 ctext-content">{item.text}</p>
                                                        </div>
                                                        <Dropdown className="message-box-drop">
                                                            <Dropdown.Toggle variant="a" id="dropdown-basic" className='arrow-none'>
                                                                <i className="ri-more-2-fill"></i>
                                                            </Dropdown.Toggle>
                                                            <Dropdown.Menu>
                                                                <Dropdown.Item href="#"><i className="ri-reply-line me-2 text-muted align-bottom"></i>Reply</Dropdown.Item>
                                                                <Dropdown.Item href="#"><i className="ri-file-copy-line me-2 text-muted align-bottom"></i>Copy</Dropdown.Item>
                                                                <Dropdown.Item href="#"><i className="ri-delete-bin-5-line me-2 text-muted align-bottom"></i>Delete</Dropdown.Item>
                                                            </Dropdown.Menu>
                                                        </Dropdown>
                                                    </div>
                                                    <div className="conversation-name">
                                                        <small className="text-muted time">{item.time}</small> <span className="text-success check-message-icon"><i className="ri-check-double-line align-bottom"></i></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    ))
                                }
                            </ul>
                        </SimpleBar>
                    </div>
                    <div className="border-top border-top-dashed">
                        <Row className="g-2 mx-3 mt-2 mb-3">
                            <div className="col">
                                <div className="position-relative">
                                    <input type="text" className="form-control border-light bg-light" placeholder="Enter Message..." />
                                </div>
                            </div>
                            <div className="col-auto">
                                <Button variant="secondary"><i className="bi bi-send"></i></Button>
                            </div>
                        </Row>
                    </div>
                </Card.Body>
            </Card>
        </React.Fragment>
    )
}

export default RightSide