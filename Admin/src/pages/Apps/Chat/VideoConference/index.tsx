import BreadCrumb from 'Common/BreadCrumb'
import { memberdata, video1 } from 'Common/data'
import React, { useEffect, useRef, useState } from 'react'
import { Badge, Button, Card, Col, Container, Dropdown, Form, Modal, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { createSelector } from 'reselect'
import SimpleBar from 'simplebar-react';
import { getModal as onGetModal, getVideoChat as onGetVideoChat, addVideoChat as onAddVideoChat } from 'slices/thunk';

import avatar1 from "assets/images/users/avatar-1.jpg";
import avatar2 from "assets/images/users/avatar-2.jpg";

type videoChatType = {
    id: number;
    img: string;
    msg: string;
    name: string;
};
type VideoItemType = {
    id: number;
    name: string;
    picture: string;
    isCanvas?: boolean;
};

interface memberdataType {
    id: number,
    name: string,
    avatar: string
}

const VideoConference = () => {

    // video
    const localVideoRef = useRef<HTMLVideoElement | null>(null);
    const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
    const [zoomRange, setZoomRange] = useState<number>(1);
    const [meetingVolume, setMeetingVolume] = useState<boolean>(false);
    const [scale, setScale] = useState<number>(1);
    const [captureImg, setCaptureImg] = useState<boolean>(false);
    const [startVideoCall, setStartVideoCall] = useState<boolean>(false);
    const [counter, setCounter] = useState({ hours: 0, minutes: 0, seconds: 0 });
    const canvas = document.getElementById("captureCanvas 4") as HTMLElement | null | any;
    const [chatInput, setChatInput] = useState<string>();
    const [videodata, setVideoData] = useState<any>()
    const [videoError, setVideoError] = useState<any>('');
    const [imgStore, setImgStore] = useState<memberdataType[]>(memberdata);
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [dataArray, setDataArray] = useState<videoChatType[]>([]);
    const videoRef = useRef<any>();
    //modal
    const [isShow, setIsShow] = useState<boolean>(false)
    const hideModal = () => setIsShow(!isShow);

    const dispatch = useDispatch<any>();

    const selectChatdata = createSelector(
        (state: any) => state.Chat,
        (state) => ({
            modallist: state.modallist,
            videoChat: state.videoChat,
        })
    );

    const { modallist, videoChat } = useSelector(selectChatdata);

    // get data
    useEffect(() => {
        dispatch(onGetModal())
        dispatch(onGetVideoChat())
    }, [dispatch]);

    // store data in array
    useEffect(() => {
        setVideoData(modallist)
    }, [modallist])


    const handleClick = (item: any) => {
        const newData = [...imgStore, item];
        setImgStore(newData);
    }

    // vidoe chat submit
    const id: number = (Math.floor(Math.random() * (30 - 20)) + 20)
    const handleShowVideoChat = (event: any) => {
        event.preventDefault();
        const newChat = {
            id: id,
            img: id / 2 === 0 ? avatar1 : avatar2,
            msg: chatInput,
            name: id / 2 === 0 ? "Jennifer" : "Alyssa"
        };
        dispatch(onAddVideoChat(newChat))
        setChatInput('');
    }

    // vidoe chat submit on keyPress
    const onKeyPress = (ele: any) => {
        const { key } = ele;
        if (key === "Enter") {
            ele.preventDefault();
            const newChat = {
                id: id,
                img: id / 2 === 0 ? avatar1 : avatar2,
                msg: chatInput,
                name: id / 2 === 0 ? "Jennifer" : "Alyssa"
            };
            dispatch(onAddVideoChat(newChat))
            setChatInput('')
        }
    };

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentIndex((prevIndex: any) => {
                if (prevIndex >= videoChat.length - 1) {
                    clearInterval(intervalId);
                } else {
                    return prevIndex + 1;
                }
            });
        }, 1000);

        return () => clearInterval(intervalId);
    }, [videoChat, currentIndex]);

    useEffect(() => {
        if (currentIndex < videoChat.length) {
            const currentItem = videoChat[currentIndex];
            if (currentItem) {
                setDataArray((prevDataArray: videoChatType[]) => {
                    const updatedArray = [...prevDataArray];
                    updatedArray[currentIndex] = currentItem;
                    return updatedArray;
                });
            }
        }
    }, [currentIndex, videoChat])

    useEffect(() => {
        if (videoChat.length > dataArray.length) {
            const newItem = videoChat[videoChat.length - 1];

            setDataArray((prevDataArray: videoChatType[]) => [
                ...prevDataArray,
                newItem,
            ]);
        }
    }, [chatInput, videoChat, dataArray.length]);

    useEffect(() => {
        if (videoRef.current.el) {
            videoRef.current.getScrollElement().scrollTop = videoRef.current.getScrollElement().scrollHeight;
        }
    }, [dataArray])

    // search
    const handleSearch = (ele: any) => {
        let search = ele.target.value;
        if (search) {
            setVideoData(modallist?.filter((data: any) => data.name.toLowerCase().includes(search)))
        } else {
            setVideoData(modallist)
        }
    }
    // vidoe call timming
    useEffect(() => {
        let interval: any;

        if (startVideoCall) {
            interval = setInterval(() => {
                setCounter((prevCounter) => {
                    const { hours, minutes, seconds } = prevCounter;
                    let newSeconds = seconds + 1;
                    let newMinutes = minutes;
                    if (newSeconds === 60) {
                        newSeconds = 0;
                        newMinutes = minutes + 1;
                    }
                    let newHours = hours;
                    if (newMinutes === 60) {
                        newMinutes = 0;
                        newHours = hours + 1;
                    }

                    return { hours: newHours, minutes: newMinutes, seconds: newSeconds };
                });
            }, 1000);
        } else {
            clearInterval(interval);
        }

        return () => clearInterval(interval);
    }, [startVideoCall]);

    const formattedCounter = `${counter.hours.toString().padStart(2, '0')}:${counter.minutes.toString().padStart(2, '0')}:${counter.seconds.toString().padStart(2, '0')}`;

    // capture Video Img Button
    const captureImage = () => {
        const canvasImg = canvas.parentElement.children[1];
        const context = canvas.getContext('2d'); // Use 'image/png' for PNG format
        context.drawImage(localVideoRef.current, 0, 0, canvas.width, canvas.height);

        if (startVideoCall) {
            setCaptureImg(true)
            canvas.style.display = "block";
            canvasImg.style.display = "none"
        } else {
            setCaptureImg(false)
            canvas.style.display = "none"
        }
    }

    // download img Button
    const downloadPhoto = () => {
        setCaptureImg(true);
        const dataURL = canvas.toDataURL('image/jpeg'); // Use 'image/png' for PNG format
        const link = document.createElement('a');
        link.href = dataURL;
        link.download = 'captured-photo.jpg'; // Change the filename as needed
        link.click();
    }

    // zoom Range Status
    const handleZoom = (ele: any) => {
        setZoomRange(ele.target.value);
        setScale(ele.target.value)
    }

    // meeting Volume disable
    useEffect(() => {
        setTimeout(() => {
            setMeetingVolume(false)
        }, 5000)
    }, [meetingVolume])

    // start and stop video call
    useEffect(() => {
        let localStream: MediaStream | null = null;

        const getMediaStream = async () => {
            try {
                localStream = await navigator.mediaDevices.getUserMedia({ video: startVideoCall, audio: true });

                if (localVideoRef.current) {
                    localVideoRef.current.srcObject = localStream;
                }
            } catch (error) {
                setVideoError(error);
                setStartVideoCall(false)
                // alert(error);
            }

        };

        getMediaStream();
    }, [startVideoCall]);

    document.title = "Video Conference | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb hideModal={hideModal} isVideo={true} isAppOne={true} isVideoConference={true} />

                <Row>
                    {(video1 || []).map((videoChat: VideoItemType, index: number) => (
                        <Col key={index} xl={3} sm={6}>
                            <Card className="video-chat shadow-none overflow-hidden border-0">
                                <Button variant="secondary" size="sm" className="btn-icon btn-sm position-absolute m-2 end-0 top-0">
                                    <i className="bi bi-mic-mute"></i>
                                </Button>
                                <img src={videoChat.picture} alt="" className="img-fluid rounded"
                                />
                                <button className="btn btn-icon btn-sm btn-secondary position-absolute m-2 end-0 top-0"><i className="bi bi-mic-mute"></i></button>
                                {
                                    videoChat.isCanvas &&
                                    <canvas id={`captureCanvas ${videoChat.id}`} className="card card-height-100 card-body p-0 mb-0 object-fit-cover w-100" style={{ display: "none" }} width="333" height="229"></canvas>
                                }

                                <div className="overlay-content position-absolute bottom-0 p-3">
                                    <Link to="#!">
                                        <h6 className="text-white fs-md badge bg-light bg-opacity-25 mb-0">
                                            <i className="bi bi-person-fill me-1 align-baseline"></i> {videoChat.name}
                                        </h6>
                                    </Link>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>

                <Row>
                    <div className='col-lg'>
                        <Card className="shadow-none border-0 overflow-hidden">
                            <div className="ratio ratio-16x9">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="text-center">
                                        <div className="wrapper">
                                            <div className="video-main">
                                                <div className="promo-video">
                                                    <div className="waves-block">
                                                        <div className="waves wave-1"></div>
                                                        <div className="waves wave-2"></div>
                                                        <div className="waves wave-3"></div>
                                                    </div>
                                                </div>
                                                <img src={avatar1} alt="" className="avatar-lg rounded-circle position-relative" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <video id="localVideo" ref={localVideoRef} width="100%" style={{ transform: `scale(${scale})` }} autoPlay muted></video>
                                <video id="remoteVideo" ref={remoteVideoRef} width="100%" style={{ transform: `scale(${scale})` }} autoPlay></video>
                            </div>
                            <Badge className="bg-danger d-inline-block position-absolute top-0 end-0 m-3 fs-lg fw-normal">
                                <i className="bi bi-record2 me-1 align-baseline"></i>
                                <span id="videoChatTime" className="timerClock">{!videoError ? formattedCounter : "00:00:00"}</span>
                            </Badge>
                            <div className="position-absolute bottom-0 mb-4 start-0 end-0 text-center">
                                <ul className="main-chat-setting-menu list-unstyled gap-2 flex-wrap mb-0 bg-white p-2 rounded d-inline-flex shadow-lg align-items-center">
                                    <input type="range" id="meetingVolume" className={`${meetingVolume ? "" : "d-none"}`} name="volume" min="0" max="100" />
                                    <li><Button variant="success" id="startVideoCall" onClick={() => { setStartVideoCall(true); alert(videoError) }} disabled={startVideoCall}>Join Meeting</Button></li>
                                    <li><Button variant='info' className="btn-icon" id="captureVideoImgButton" onClick={captureImage} disabled={!startVideoCall}><i className="bi bi-image"></i> </Button> </li>
                                    <li><Button variant='danger' id="endVideoCall" onClick={() => { setStartVideoCall(false); setCounter({ hours: 0, minutes: 0, seconds: 0 }); }} disabled={!startVideoCall}>End Meeting</Button></li>
                                    <li><Button variant='warning' className={`${!captureImg ? "d-none" : ""}`} id="downloadButton" onClick={downloadPhoto}><i className="bx bx-download"></i></Button>                                    </li>
                                    <li id="zoomRangeStatus" className={`${!videoError ? startVideoCall ? "" : "d-none" : "d-none"}`}>
                                        <span><i className="ri-zoom-out-line"></i></span>
                                        <input
                                            type="range"
                                            id="zoomRange"
                                            min="0.5"
                                            max="2"
                                            step="0.1"
                                            value={zoomRange}
                                            onChange={(e: any) => handleZoom(e)}
                                        />
                                        <span><i className="ri-zoom-in-line"></i></span>
                                    </li>
                                    <li>
                                        <Dropdown>
                                            <Dropdown.Toggle variant="ghost-dark" className="btn-icon arrow-none" id="dropdown-basic">
                                                <i className="bi bi-three-dots-vertical"></i>
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item onClick={() => setMeetingVolume(true)}><i className="bi bi-volume-up align-baseline me-1"></i> Sound</Dropdown.Item>
                                                <Dropdown.Item><i className="bi bi-chat-left-text align-baseline me-1"></i> Chat</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </li>
                                </ul>
                            </div>
                        </Card>
                    </div>
                    <Col lg={4}>
                        <Card className="overflow-hidden">
                            <div className="card-header align-items-center d-flex bg-primary-subtle text-primary px-3 py-2">
                                <div className="flex-grow-1">
                                    <h5 className="card-title text-primary-emphasis profile-username mb-0">Top Chats
                                    </h5>
                                </div>
                                <div className="flex-shrink-0">
                                    <div className="mt-n1">
                                        <Dropdown>
                                            <Dropdown.Toggle as={Button} variant='icon' bsPrefix='arrow-none' type="button">
                                                <i className="bi bi-three-dots-vertical"></i>
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu as="ul">
                                                <Dropdown.Item href="#"> <i className="bx bx-user-circle align-baseline me-1"></i>Participants</Dropdown.Item>
                                                <Dropdown.Item href="#"><i className="bi bi-chat-left-text align-baseline me-1"></i>Chats</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </div>
                            </div>

                            <Card.Body className="p-0">
                                <div >
                                    <SimpleBar className="chat-conversation p-3 simplebar-scrollable-y" ref={videoRef} data-simplebar="init" style={{ height: "373px" }} id="users-chat">
                                        <ul className="list-unstyled chat-conversation-list chat-sm" id="users-conversation">
                                            {
                                                (dataArray || []).map((item: videoChatType, index: number) => {
                                                    return (
                                                        <li className={`chat-list left ${item.id}`} key={index}>
                                                            <div className="conversation-list">
                                                                <div className="chat-avatar">
                                                                    <img src={item.img} alt="" />
                                                                </div>
                                                                <div className="user-chat-content">
                                                                    <div className="ctext-wrap">
                                                                        <div className="ctext-wrap-content">
                                                                            <p className="mb-0 ctext-content">{item.msg}</p>
                                                                        </div>
                                                                        <Dropdown className="align-self-start message-box-drop">
                                                                            <Dropdown.Toggle as="a" href="#">
                                                                                <i className="ri-more-2-fill"></i>
                                                                            </Dropdown.Toggle>
                                                                            <Dropdown.Menu>
                                                                                <Dropdown.Item href="#"><i className="ri-reply-line me-2 text-muted align-bottom"></i>report</Dropdown.Item>
                                                                                <Dropdown.Item href="#"><i className="ri-file-copy-line me-2 text-muted align-bottom"></i>block</Dropdown.Item>
                                                                            </Dropdown.Menu>
                                                                        </Dropdown>
                                                                    </div>
                                                                    <div className="conversation-name">
                                                                        <small className="text-muted time">{item.name}</small>
                                                                        <span className="text-success check-message-icon">
                                                                            <i className="ri-check-double-line align-bottom"></i>
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                    )
                                                })
                                            }
                                        </ul>
                                    </SimpleBar>
                                    <div className="border-top border-top-dashed">
                                        <form id="chatinput-form">
                                            <Row className="g-2 mx-3 mt-2 mb-3">
                                                <div className="col">
                                                    <div className="position-relative">
                                                        <Form.Control type="text" className="border-light bg-light" placeholder="Enter Message..." id="chat-input" autoComplete='off' value={chatInput} onChange={(e: any) => setChatInput(e.target.value)} onKeyDown={onKeyPress} />
                                                    </div>
                                                </div>
                                                <div className="col-auto">
                                                    <Button variant='secondary' onClick={(e) => handleShowVideoChat(e)}><i className="ph-paper-plane-right"></i></Button>
                                                </div>
                                            </Row>
                                        </form>
                                    </div>
                                </div>

                            </Card.Body>
                        </Card>
                    </Col >
                </Row >

            </Container >

            {/* Modal */}
            <Modal tabIndex={1} show={isShow} id="inviteMembersModal" onHide={hideModal} className='fade' centered >
                <div className="modal-content border-0">
                    <Modal.Header className="p-3 ps-4 bg-primary-subtle" closeButton>
                        <h5 className="modal-title" id="inviteMembersModalLabel">Add Participant</h5>
                    </Modal.Header>
                    <Modal.Body className='p-4'>
                        <div className="search-box mb-3">
                            <input type="text" className="form-control bg-light border-light" placeholder="Search here..."
                                onChange={(e: any) => handleSearch(e)}
                            />
                            <i className="ri-search-line search-icon"></i>
                        </div>

                        <div className="mb-4 d-flex align-items-center">
                            <div className="me-2">
                                <h5 className="mb-0 fs-md">Members:</h5>
                            </div>
                            <div className="avatar-group justify-content-center">
                                {(imgStore || []).map((member: any, idx: any) => (
                                    <Link
                                        key={idx}
                                        to="#"
                                        className="avatar-group-item"
                                        data-bs-toggle="tooltip"
                                        data-bs-trigger="hover"
                                        data-bs-placement="top"
                                        title={member.name}
                                    >
                                        <div className="avatar-xs">
                                            {
                                                member.logo ?
                                                    <div className={`avatar-title bg-${member.color}-subtle text-${member.color} rounded-circle`}>
                                                        {member.logo}
                                                    </div>
                                                    :
                                                    <img src={member.avatar} alt={member.name} className="rounded-circle img-fluid" />
                                            }
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <SimpleBar className="mx-n4 px-4" style={{ maxHeight: '225px' }}>
                            <div className="vstack gap-3">
                                {videodata && videodata?.map((member: any, idx: any) => {

                                    return (
                                        <div className="d-flex align-items-center" key={idx}>
                                            <div className="avatar-xs flex-shrink-0 me-2">
                                                {
                                                    member.avatar ?
                                                        <img src={member.avatar} alt={member.name} className="img-fluid rounded-circle" />
                                                        :
                                                        <div className={`avatar-title bg-${member.color}-subtle text-${member.color} rounded-circle`}>
                                                            {member.logo}
                                                        </div>
                                                }
                                            </div>
                                            <div className="flex-grow-1">
                                                <h5 className="fs-md mb-0">
                                                    <Link to="#" className="text-body d-block">
                                                        {member.name}
                                                    </Link>
                                                </h5>
                                            </div>
                                            <div className="flex-shrink-0">
                                                <button type="button" className="btn btn-light btn-sm" onClick={() => handleClick(member)}>
                                                    Add
                                                </button>
                                            </div>
                                        </div>
                                    )
                                }
                                )}
                            </div>
                        </SimpleBar>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="light" className="w-xs" onClick={hideModal} >
                            Cancel
                        </Button>
                        <Button variant="primary" className="w-xs" onClick={hideModal} >
                            Add Participant
                        </Button>
                    </Modal.Footer>
                </div>
            </Modal>
        </React.Fragment >
    )
}

export default VideoConference