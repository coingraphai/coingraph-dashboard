import Spinners from 'Common/Spinner';
import React, { useState } from 'react'
import { Badge, Button, Card, Nav, OverlayTrigger, Tab, Tooltip } from 'react-bootstrap'
import { Link } from 'react-router-dom';
import SimpleBar from 'simplebar-react';

interface Chatsidebar {
    chats: any;
    handleChangeChat: any;
    Chat_Box_Username: any;
    loading: boolean
}

const Sidebar = ({ chats, handleChangeChat, Chat_Box_Username, loading }: Chatsidebar) => {
    const [isLoading, setLoading] = useState<boolean>(loading)
    return (
        <React.Fragment>
            <div className="chat-leftsidebar">
                <Tab.Container defaultActiveKey="connectionList" >
                    <Card.Body>
                        <div className="d-flex align-items-center mb-4">
                            <div className="flex-grow-1">
                                <h5 className="mb-0">Connections</h5>
                            </div>
                            <div className="flex-shrink-0">
                                <OverlayTrigger
                                    placement="bottom"
                                    overlay={<Tooltip id="tooltip-add-contact">Add Contact</Tooltip>}
                                    trigger={['hover', 'focus']}
                                >
                                    <Button type="button" className="btn btn-subtle-primary btn-sm">
                                        <i className="ri-add-line align-bottom"></i>
                                    </Button>
                                </OverlayTrigger>
                            </div>
                        </div>


                        {/* Tab */}
                        <Nav variant="pills" as="ul" className="bg-light nav-justified p-1 mb-0 rounded-pill" id="connection-tab"  >
                            <Nav.Item>
                                <Nav.Link as="li" style={{ cursor: "pointer" }} eventKey="connectionList" className="rounded-pill">Connections</Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link as="li" style={{ cursor: "pointer" }} eventKey="favoritesConnection" className="rounded-pill">Favorites</Nav.Link>
                            </Nav.Item>
                        </Nav>

                    </Card.Body>

                    {/* Tab-Content */}
                    {
                        isLoading ? <Spinners setLoading={setLoading} />
                            :
                            <Tab.Content>
                                <Tab.Pane eventKey="connectionList" className="show">
                                    <SimpleBar className="chat-room-list">
                                        <ul className="list-unstyled chat-list chat-user-list" id="userList">
                                            {(chats || [])?.map((data: any) => (
                                                data.chates?.map((user: any, idx: number) => {
                                                    return (

                                                        <li key={idx} id={`contact-id-${user.id}`} data-name="direct-message" className={Chat_Box_Username === user.name ? 'active' : ''}>
                                                            <Link to="#!"
                                                                className={`${user.badge !== 0 && "unread-msg-user"}`}
                                                                onClick={() => {
                                                                    handleChangeChat(user);
                                                                }}
                                                            >
                                                                <div className="d-flex align-items-center">
                                                                    <div className={`flex-shrink-0 chat-user-img align-self-center me-2 ms-0 ${user.status === "Online" ? "online" : "away"}`}>
                                                                        {
                                                                            user.avatar &&
                                                                            <div className="avatar-xs">
                                                                                <img src={user.avatar} className="userprofile rounded-circle img-fluid" alt="" />
                                                                                <span className="user-status"></span>
                                                                            </div>
                                                                        }
                                                                        {
                                                                            user.logo &&
                                                                            <div className="avatar-xs">
                                                                                <div className="avatar-title rounded-circle bg-primary text-white fs-xxs">
                                                                                    {user.logo}
                                                                                </div>
                                                                                <span className="user-status"></span>
                                                                            </div>
                                                                        }
                                                                    </div>
                                                                    <div className="flex-grow-1 overflow-hidden me-2">
                                                                        <h6 className="text-truncate mb-1 lh-base">{user.name}</h6>
                                                                        <p className="text-truncate text-muted fs-xs fw-normal mb-0">{user.message}</p>
                                                                    </div>
                                                                    <div className="flex-shrink-0 fs-2xs align-self-start text-end"> {user.date}
                                                                        {
                                                                            user.badge &&
                                                                            user.badge !== 0 &&
                                                                            <div className="mt-1" id={"unread-msg-user" + user.id}>
                                                                                <Badge bg="danger" className="p-0 d-flex align-items-center justify-content-center ms-auto chat-user-msg-count">{user.badge}</Badge>
                                                                            </div>
                                                                        }
                                                                    </div>
                                                                </div>
                                                            </Link>
                                                        </li>

                                                    )
                                                })

                                            ))}
                                        </ul>

                                        <div className="card-body py-0 d-flex align-items-center my-2">
                                            <div className="flex-grow-1">
                                                <h4 className="mb-0 fs-xs text-muted text-uppercase">Connection Groups</h4>
                                            </div>
                                            <div className="flex-shrink-0">
                                                <OverlayTrigger
                                                    placement="bottom"
                                                    overlay={<Tooltip>Create Group</Tooltip>}
                                                    trigger={['hover', 'focus']}
                                                >
                                                    <Button type="button" className="btn btn-subtle-success btn-sm">
                                                        <i className="ri-add-line align-bottom"></i>
                                                    </Button>
                                                </OverlayTrigger>
                                            </div>

                                        </div>

                                        <div className="chat-message-list">
                                            <ul
                                                className="list-unstyled chat-list chat-user-list mb-0 users-list"
                                                id="channelList"
                                            >
                                                {(chats || []).map((data: any) => (
                                                    data.connection?.map((channel: any, key: number) => (
                                                        <React.Fragment key={key}>
                                                            <li className={Chat_Box_Username === channel.name ? 'active' : ''} id={`contact-id-${channel.id}`}>
                                                                <Link to="#"
                                                                    onClick={() => {
                                                                        handleChangeChat(channel);
                                                                    }}>
                                                                    <div className="d-flex align-items-center">
                                                                        <div className="flex-shrink-0 chat-user-img align-self-center me-2 ms-0">
                                                                            <div className="avatar-xxs">
                                                                                <div className="avatar-title bg-light rounded-circle text-body">
                                                                                    #
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex-grow-1 overflow-hidden">
                                                                            <p className="text-truncate mb-0">
                                                                                {channel.name}
                                                                            </p>
                                                                        </div>
                                                                        {channel.unReadMessage && channel.unReadMessage !== 0 && (
                                                                            <div className="flex-shrink-0" id={"unread-msg-user" + channel.id}>
                                                                                <Badge bg="dark-subtle" className="text-body rounded p-1">
                                                                                    {channel.unReadMessage}
                                                                                </Badge>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </Link>
                                                            </li>
                                                        </React.Fragment>
                                                    ))
                                                ))}
                                            </ul>
                                        </div>

                                    </SimpleBar>
                                </Tab.Pane>
                                <Tab.Pane eventKey="favoritesConnection" className="show">
                                    <SimpleBar className="chat-room-list">
                                        <ul className="list-unstyled chat-list chat-user-list" id="userList">
                                            {(chats || [])?.map((data: any) => (
                                                data.chates?.map((user: any, idx: number) => {
                                                    return (

                                                        <li key={idx} id={`contact-id-${user.id}`} data-name="direct-message" className={Chat_Box_Username === user.name ? 'active' : ''}>
                                                            <Link to="#!"
                                                                className={`${user.badge !== 0 && "unread-msg-user"}`}
                                                                onClick={() => {
                                                                    handleChangeChat(user);
                                                                }}
                                                            >
                                                                <div className="d-flex align-items-center">
                                                                    <div className={`flex-shrink-0 chat-user-img align-self-center me-2 ms-0 ${user.status === "Online" ? "online" : "away"}`}>
                                                                        {
                                                                            user.avatar &&
                                                                            <div className="avatar-xs">
                                                                                <img src={user.avatar} className="userprofile rounded-circle img-fluid" alt="" />
                                                                                <span className="user-status"></span>
                                                                            </div>
                                                                        }
                                                                        {
                                                                            user.logo &&
                                                                            <div className="avatar-xs">
                                                                                <div className="avatar-title rounded-circle bg-primary text-white fs-xxs">
                                                                                    {user.logo}
                                                                                </div>
                                                                                <span className="user-status"></span>
                                                                            </div>
                                                                        }
                                                                    </div>
                                                                    <div className="flex-grow-1 overflow-hidden me-2">
                                                                        <h6 className="text-truncate mb-1 lh-base">{user.name}</h6>
                                                                        <p className="text-truncate text-muted fs-xs fw-normal mb-0">{user.message}</p>
                                                                    </div>
                                                                    <div className="flex-shrink-0 fs-2xs align-self-start text-end"> {user.date}
                                                                        {
                                                                            user.badge &&
                                                                            user.badge !== 0 &&
                                                                            <div className="mt-1" id={"unread-msg-user" + user.id}>
                                                                                <Badge bg="danger" className="p-0 d-flex align-items-center justify-content-center ms-auto chat-user-msg-count">{user.badge}</Badge>
                                                                            </div>
                                                                        }
                                                                    </div>
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    )
                                                })))}
                                        </ul>
                                    </SimpleBar>
                                </Tab.Pane>
                            </Tab.Content>
                    }

                </Tab.Container>
            </div>
        </React.Fragment >
    )
}

export default Sidebar