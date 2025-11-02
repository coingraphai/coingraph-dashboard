import { sharreddata } from 'Common/data'
import React from 'react'
import { Button, Card, Col, Dropdown, OverlayTrigger, Row, Tab, Tooltip } from 'react-bootstrap'
import { Link } from 'react-router-dom';
interface SharredDataType {
    id: number;
    type: string;
    name: string;
    size: string;
    icon: string;
    color: string;
    members: any;
}
interface Member {
    email: string;
    avatar: string;
    avatarspell?: string;
    isInitial?: boolean;
    prop?: string;
    isMore?: boolean;
}

const Shared = () => {

    return (
        <React.Fragment>
            <Tab.Pane eventKey="sharedWithMe">
                <div className="d-flex flex-wrap gap-3 align-items-center mb-3">
                    <div className="flex-grow-1">
                        <h5 className="mb-0">Shared with me</h5>
                    </div>
                    <div className="flex-shrink-0">
                        <OverlayTrigger placement="top" overlay={<Tooltip>Hide for Filter</Tooltip>}>
                            <Button variant="ghost-primary" className="btn-icon" >
                                <i className="bi bi-funnel"></i>
                            </Button>
                        </OverlayTrigger>
                        <OverlayTrigger placement="top" overlay={<Tooltip>List Layout</Tooltip>}>
                            <Button variant="ghost-primary" className="btn-icon" >
                                <i className="bi bi-list-task"></i>
                            </Button>
                        </OverlayTrigger>
                        <OverlayTrigger placement="top" overlay={<Tooltip>Hide Details</Tooltip>}>
                            <Button variant="ghost-primary" className="btn-icon" >
                                <i className="bi bi-exclamation-circle-fill"></i>
                            </Button>
                        </OverlayTrigger>
                    </div>
                </div>

                <Row>
                    {(sharreddata || []).map((item: SharredDataType, index: number) => (
                        <Col key={index} xl={3} lg={4} sm={6}>
                            <Card>
                                <Card.Body>
                                    <div className="d-flex gap-2 mb-4">
                                        <div className="avatar-sm">
                                            <div className={`avatar-title bg-${item.color}-subtle text-${item.color} fs-3xl rounded`}>
                                                <i className={item.icon}></i>
                                            </div>
                                        </div>
                                        <div className="flex-grow-1 overflow-hidden">
                                            <Link to="#!">
                                                <h5 className="fs-lg text-truncate">{item.name}</h5>
                                            </Link>
                                            <p className="text-muted mb-0">{item.size}</p>
                                        </div>
                                        <Dropdown className='flex-shrink-0'>
                                            <Dropdown.Toggle as="a" className="text-reset d-inline-block arrow-none" id={`dropdown-${index}`}>
                                                <i className="bi bi-three-dots-vertical"></i>
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item href="#"><i className="bi bi-exclamation-circle align-baseline me-1"></i> Overview</Dropdown.Item>
                                                <Dropdown.Item href="#"><i className="bi bi-download me-1 align-baseline"></i> Download</Dropdown.Item>
                                                <Dropdown.Item href="#"><i className="bi bi-trash3 me-1 align-middle"></i> Delete</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                    <div className="avatar-group">
                                        {item.members && (item.members || []).map((member: Member, idx: number) => (
                                            <OverlayTrigger
                                                key={idx}
                                                placement="top"
                                                overlay={<Tooltip>{member.email}</Tooltip>}
                                            >
                                                {
                                                    member.avatar
                                                        ?
                                                        <Link key={idx} to="#" className="avatar-group-item" data-bs-placement="top" data-bs-original-title={`Member ${index + 1}`}>
                                                            <img src={member.avatar} alt="" className="rounded-circle avatar-xs" />
                                                        </Link>
                                                        :
                                                        <Link to="#" className="avatar-group-item" data-bs-placement="top" data-bs-original-title={`Member ${index + 1}`}>
                                                            <div className="avatar-xs">
                                                                <div className={`avatar-title rounded-circle ${member.prop}`}>
                                                                    {member.avatarspell}
                                                                </div>
                                                            </div>
                                                        </Link>}
                                            </OverlayTrigger>
                                        ))}
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Tab.Pane>
        </React.Fragment>
    )
}

export default Shared