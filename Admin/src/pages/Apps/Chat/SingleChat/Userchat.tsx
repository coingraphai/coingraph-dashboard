import React, { useEffect, useRef, useState } from 'react'
import { Alert, Badge, Button, Card, Col, Dropdown, Form, Modal, Offcanvas, OverlayTrigger, ProgressBar, Row, Tooltip } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import SimpleBar from 'simplebar-react';
import { useDispatch } from 'react-redux';
import { offcanvasdata } from 'Common/data';
import EmojiPicker from 'emoji-picker-react';

// image
import userDummy from "assets/images/users/user-dummy-img.jpg"
import small1 from "assets/images/small/img-1.jpg"
import small2 from "assets/images/small/img-2.jpg"
import small3 from "assets/images/small/img-3.jpg"
import avatar from "assets/images/users/avatar-1.jpg"
import multiImg from "assets/images/users/multi-user.jpg";
import Spinners from 'Common/Spinner';

interface ChatUser {
  getMessages: any;
  onAddMessage: any;
  setCurrentRoomId: any;
  onDeleteMessage: any;
  onDeleteChannel: any;
  Chat_Box_Username: any;
  Chat_Box_Image: any;
  Chat_Box_Status: string
  userChatShow: any;
  backToUserChat: any;
  channelsRoomId?: number,
  onAddChannel: any,
  combinedData: any,
  loading: boolean
}

type SpeechRecognition = /*unresolved*/ any;

const Userchat = ({
  Chat_Box_Image,
  Chat_Box_Username,
  onAddMessage,
  onDeleteMessage,
  onDeleteChannel,
  userChatShow,
  backToUserChat,
  channelsRoomId,
  onAddChannel,
  combinedData,
  Chat_Box_Status,
  loading
}: ChatUser) => {
  const dispatch = useDispatch<any>();
  const [curMessage, setcurMessage] = useState<string>("");
  const [search_Menu, setsearch_Menu] = useState<boolean>(false);
  const [settings_Menu, setsettings_Menu] = useState<boolean>(false);
  const [reply, setreply] = useState<any>();

  const [showError, setShowError] = useState<boolean>(false);
  const [emojiPicker, setemojiPicker] = useState<boolean>(false);
  // emoji like count
  const [countUp, setCountUp] = useState<number>(46);
  const [countDown, setCountDown] = useState<number>(7);
  const [likeMsg, setLikeMsg] = useState<number>(13);
  //modal
  const [recieveCall, setRecieveCall] = useState<boolean>(false);
  const [callingModal, setCallingModal] = useState<boolean>(false);
  const handleShow = () => { setCallingModal(!callingModal); setRecieveCall(false) }
  const [isLoading, setLoading] = useState<boolean>(loading)
  //Toggle Chat Box Menus
  const toggleSearch = () => {
    setsearch_Menu(!search_Menu);
  };

  const toggleSettings = () => {
    setsettings_Menu(!settings_Menu);
  };

  // Speech recognition
  const [inputText, setInputText] = useState<string>('');
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const startRecognition = () => {
    setIsRecording(true);
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {

      const recognition: SpeechRecognition | null = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
      recognition.lang = 'en-US, fr-FR, es-ES, hi-IN, gu-IN';

      recognition.onresult = (event: any) => {
        const result = event.results[0][0].transcript;
        // Handle the recognition result here
        // console.log('Recognition Result:', result);
        setInputText(result)
      };

      recognition.current = recognitionRef;
      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.onerror = () => {
        alert('Speech recognition is not supported in this browser');
        setIsRecording(false);
      };

      recognition.start();
    } else {
      console.log('Speech recognition is not supported in this browser.');
    }
  };

  const stopRecognition = () => {
    const recognition = recognitionRef.current;
    if (recognition) {
      setIsRecording(false);
      recognition.stop();
    }
  }

  useEffect(() => {
    setcurMessage(inputText);
  }, [inputText]);

  const [imgSrc, setImgSrc] = useState<any>('');

  const addMessage = () => {
    const currentTime = new Date();
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const ampm = hours >= 12 ? 'pm' : 'am';
    if (curMessage !== "" || imgSrc !== "") {
      if (channelsRoomId) {
        const newChannel: any = {
          id: `chat-list-${Math.floor(Math.random() * 100)}`,
          from_id: 1,
          to_id: 2,
          imgSrc: imgSrc,
          reply: reply,
          msg: curMessage,
          has_dropDown: true,
          has_images: [],
          has_files: [],
          datetime: `${hours}:${minutes} ${ampm}`,
          isReplied: 2,
          has_reactEmoji: []
        }
        dispatch(onAddChannel(newChannel));
      } else {
        const newMessage: any = {
          id: `chat-list-${Math.floor(Math.random() * 100)}`,
          from_id: 1,
          to_id: 2,
          imgSrc: imgSrc,
          reply: reply,
          msg: curMessage,
          has_dropDown: true,
          has_images: [],
          has_files: [],
          datetime: `${hours}:${minutes} ${ampm}`,
          isReplied: 2,
          has_reactEmoji: []
        };
        dispatch(onAddMessage(newMessage));
      }
    } else {
      setShowError(true)
      setTimeout(() => {
        setShowError(false)
      }, 2000)
    }
    setreply("")
    setImgSrc("");
    setcurMessage("");
    setemojiPicker(false)
  };

  // scroll simple bar add data
  const chatRef = useRef<any>(null);
  useEffect(() => {
    if (chatRef.current.el) {
      chatRef.current.getScrollElement().scrollTop = chatRef.current.getScrollElement().scrollHeight;
    }
  }, [combinedData])

  const onKeyPress = (e: any) => {
    const { key, value } = e;
    if (key === "Enter") {
      e.preventDefault();
      setcurMessage(value);
      addMessage();
    }
  };


  //Search Message
  const searchMessages = () => {
    const searchInput = document.getElementById("searchMessage") as HTMLInputElement;
    const searchFilter = searchInput.value.toUpperCase();
    const searchUL = document.getElementById("users-conversation") as HTMLInputElement;
    const searchLI = searchUL.getElementsByTagName("li");

    Array.prototype.forEach.call(searchLI, (search: HTMLElement) => {
      const a = search.getElementsByTagName("p")[0] || '';
      const txtValue = a.textContent || a.innerText || '';

      if (txtValue.toUpperCase().indexOf(searchFilter) > -1) {
        search.style.display = "";
      } else {
        search.style.display = "none";
      }
    });
  };

  // Copy Message
  const handleClick = (ele: HTMLElement) => {
    const copy = ele.closest(".chat-list")?.querySelector('.ctext-content')?.innerHTML;
    if (copy) {
      navigator.clipboard.writeText(copy);
    }
    const copyClipboardElement = document.getElementById("copyClipBoard");
    if (copyClipboardElement) {
      copyClipboardElement.style.display = "none";
      setTimeout(() => {
        copyClipboardElement.style.display = "block";
      }, 1000);
    }
  };

  // emoji
  const [emojiArray, setemojiArray] = useState<any>("");
  const onEmojiClick = (event: any, emojiObject: any) => {
    setemojiArray([...emojiArray, emojiObject.emoji]);
    setcurMessage((prevInput) => prevInput + event.emoji);
  };

  // offcanvas
  const [show, setShow] = useState<boolean>(false)
  const hideOffcanvas = () => setShow(!show)


  const handleImageChange = (event: any) => {
    event.preventDefault();
    let reader = new FileReader();
    let file = event.target.files[0];
    reader.onloadend = () => {
      setImgSrc(reader.result);
      setreply({ name: '', msg: '', id: '', img: reader.result })
    };
    reader.readAsDataURL(file);
  };

  return (
    <React.Fragment>
      {/* <!-- Start User chat --> */}
      <div className="user-chat border-start w-100 overflow-hidden" ref={userChatShow}>
        <div className="chat-content d-lg-flex">
          {/* <!-- start chat conversation section --> */}
          <div className="w-100 overflow-hidden position-relative">
            {/* <!-- conversation user --> */}
            <div className="position-relative">
              <div className="position-relative" id="users-chat">
                <div className="p-3 user-chat-topbar border-bottom">
                  <Row className="align-items-center flex-nowrap">
                    <Col sm={4} className="col">
                      <div className="d-flex align-items-center">
                        <div className="flex-shrink-0 d-block d-lg-none me-3">
                          <Link to="#" onClick={backToUserChat} className="user-chat-remove fs-lg p-1"><i className="ri-arrow-left-s-line align-bottom"></i></Link>
                        </div>

                        <div className="flex-grow-1 overflow-hidden">
                          <div className="d-flex align-items-center">
                            {
                              channelsRoomId ?
                                <div className="flex-shrink-0 chat-user-img Online user-own-img align-self-center me-3 ms-0">
                                  <img src={multiImg} className="rounded-circle avatar-xs" alt="" />
                                </div>
                                :
                                <div className={`flex-shrink-0 chat-user-img user-own-img align-self-center me-3 ms-0 ${Chat_Box_Status === "Online" ? "online" : "away"}`}>
                                  <img src={Chat_Box_Image || userDummy} className="rounded-circle avatar-xs" alt="" />
                                  <span className="user-status"></span>
                                </div>
                            }
                            <div className="flex-grow-1 overflow-hidden">
                              <h5 className="text-truncate mb-1 fs-lg"><Link className="text-reset username" data-bs-toggle="offcanvas" to="#userProfileCanvasExample" aria-controls="userProfileCanvasExample" onClick={hideOffcanvas}>{Chat_Box_Username}</Link></h5>
                              <p className="text-truncate text-muted fs-md mb-0 userStatus"><small>{channelsRoomId ? "24 Members" : (Chat_Box_Status === "away" ? "last seen 2 minit ago" : "Online")}</small></p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col sm={8} className="col-auto">
                      <ul className="list-inline user-chat-nav text-end mb-0">
                        <li className="list-inline-item m-0">
                          <Dropdown onToggle={toggleSearch}>
                            <Dropdown.Toggle className="btn-ghost-secondary btn-icon arrow-none" type="button">
                              <i className="bi bi-search"></i>
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="p-0 dropdown-menu-end dropdown-menu-lg">
                              <div className="p-2">
                                <div className="search-box">
                                  <Form.Control type="text" className="bg-light border-light" placeholder="Search here..." id="searchMessage" onKeyUp={searchMessages} />
                                  <i className="ri-search-2-line search-icon"></i>
                                </div>
                              </div>
                            </Dropdown.Menu>
                          </Dropdown>
                        </li>

                        <li className="list-inline-item d-none d-lg-inline-block m-0">
                          <Link to='/apps-chat-video-conference' className="btn btn-ghost-secondary btn-icon video-icon arrow-none">
                            <i className="bi bi-camera-video"></i>
                          </Link>
                        </li>

                        <li className="list-inline-item d-none d-lg-inline-block m-0">
                          <Button type="button" className="btn btn-ghost-secondary btn-icon" data-bs-toggle="offcanvas" data-bs-target="#userProfileCanvasExample" aria-controls="userProfileCanvasExample" onClick={handleShow}>
                            <i className="bi bi-telephone"></i>
                          </Button>
                        </li>

                        <li className="list-inline-item m-0">
                          <Dropdown onToggle={toggleSettings}>
                            <Dropdown.Toggle className="btn-ghost-secondary btn-icon arrow-none">
                              <i className="bi bi-three-dots-vertical"></i>
                            </Dropdown.Toggle>
                            <Dropdown.Menu className="dropdown-menu-end">
                              <Dropdown.Item className="d-block d-lg-none user-profile-show" href="#"><i className="ri-user-2-fill align-bottom text-muted me-2"></i> View Profile</Dropdown.Item>
                              <Dropdown.Item href="#"><i className="ri-inbox-archive-line align-bottom text-muted me-2"></i> Archive</Dropdown.Item>
                              <Dropdown.Item href="#"><i className="ri-mic-off-line align-bottom text-muted me-2"></i> Muted</Dropdown.Item>
                              <Dropdown.Item href="#"><i className="ri-delete-bin-5-line align-bottom text-muted me-2"></i> Delete</Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </li>
                      </ul>
                    </Col>
                  </Row>
                </div>

                <SimpleBar ref={chatRef} className="chat-conversation p-3 p-lg-4" id="chat-conversation">
                  {isLoading ? <Spinners setLoading={setLoading} /> :
                    <ul className="list-unstyled chat-conversation-list" id="users-conversation">
                      {(Array.isArray(combinedData)) && (combinedData || [])?.map((user: any, index: number) => (
                        <React.Fragment key={index}>
                          {
                            user.usermessages && user.usermessages.map((item: any, inx: number) => {
                              return (
                                <li
                                  className={`chat-list ${item.to_id === 1 ? "left" : "right"}`}
                                  id={item.id}
                                  key={inx}
                                >
                                  <div className="conversation-list">
                                    {user.name === Chat_Box_Username && (
                                      <div className={`chat-avatar ${item.to_id === 1 ? "" : "d-none"}`}>
                                        {channelsRoomId ?
                                          <img
                                            src={multiImg}
                                            alt=""
                                          />
                                          :
                                          Chat_Box_Image === undefined ?
                                            <img
                                              src={userDummy}
                                              alt=""
                                            />
                                            :
                                            <img
                                              src={Chat_Box_Image}
                                              alt=""
                                            />
                                        }
                                      </div>
                                    )
                                    }

                                    <div className="user-chat-content" >
                                      <div className="ctext-wrap" key={inx}>
                                        <div className="ctext-wrap-content">
                                          {
                                            item.has_voting ?
                                              item.has_voting && item.has_voting.map((voting: any, votingId: number) => (
                                                <React.Fragment key={votingId}>
                                                  <p className="ctext-content">{item.msg}</p>
                                                  <div>
                                                    {
                                                      voting.progess.map((progessbar: any, progessId: number) => (
                                                        <ProgressBar key={progessId} className='progress-xl mb-2 bg-body-secondary' now={progessbar.progressbar} label={progessbar.title} />
                                                      ))
                                                    }
                                                  </div>
                                                </React.Fragment>
                                              ))
                                              :
                                              item.isIncomingCall ?
                                                <div className="d-flex flex-wrap align-items-center gap-2">
                                                  <div className="avatar-sm flex-shrink-0">
                                                    <div className="avatar-title bg-body-secondary rounded text-primary fs-4">
                                                      <i className="ph ph-phone-call"></i>
                                                    </div>
                                                  </div>
                                                  <div className="flex-grow-1 overflow-hidden">
                                                    <h6 className="ctext-content text-truncate">{item.msg}</h6>
                                                    <p className="text-truncate text-muted mb-0">Not answered yet.</p>
                                                  </div>
                                                  <div className='d-flex gap-1'>
                                                    <Button variant='success' size='sm' onClick={handleShow}>Answer</Button>
                                                    <Button variant='danger' size='sm'>Reject</Button>
                                                  </div>
                                                </div>
                                                :
                                                item.reply ?
                                                  <>
                                                    {
                                                      item.reply.img ?
                                                        <>
                                                          <p className={`mb-0 ctext-content ${item.msg !== "" && "mt-1"}`}>{item.msg !== "" ? item.msg : "you"}</p>
                                                          <img src={item.reply.img} alt="" width="150px" />
                                                        </>
                                                        :
                                                        <div className="replymessage-block mb-0 d-flex align-items-start">
                                                          <div className="flex-grow-1">
                                                            <h5 className="conversation-name">{item.reply.name}</h5>
                                                            <p className="mb-0">{item.reply.msg}</p>
                                                          </div>
                                                          <div className="flex-shrink-0">
                                                            <button type="button" className="btn btn-sm btn-link mt-n2 me-n3 font-size-18">
                                                            </button>
                                                          </div>
                                                        </div>
                                                    }

                                                  </>
                                                  :
                                                  item.imgSrc ?
                                                    <> <p className="mb-0 ctext-content">{item.msg}</p>
                                                      <img src={item.imgSrc} alt="" width="150px" />
                                                    </>

                                                    :
                                                    <p className="mb-0 ctext-content">{item.msg}</p>
                                          }
                                        </div>
                                        <Dropdown className="align-self-start message-box-drop">
                                          <Dropdown.Toggle
                                            href="#!"
                                            className="btn nav-btn"
                                            as="a"
                                          >
                                            <i className="ri-more-2-fill"></i>
                                          </Dropdown.Toggle>
                                          <Dropdown.Menu>
                                            <Dropdown.Item href="#" className="reply-message" onClick={() => setreply({ name: user.name, msg: item.msg, id: item.to_id, img: item.imgSrc })}>
                                              <i className="ri-reply-line me-2 text-muted align-bottom"></i>
                                              Reply
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#">
                                              <i className="ri-share-line me-2 text-muted align-bottom"></i>
                                              Forward
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#" onClick={(e: any) => handleClick(e.target)}>
                                              <i className="ri-file-copy-line me-2 text-muted align-bottom"></i>
                                              Copy
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#">
                                              <i className="ri-bookmark-line me-2 text-muted align-bottom"></i>
                                              Bookmark
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#" onClick={() => { channelsRoomId ? dispatch(onDeleteChannel(item.id)) : dispatch(onDeleteMessage(item.id)) }}>
                                              <i className="ri-delete-bin-5-line me-2 text-muted align-bottom"></i>
                                              Delete
                                            </Dropdown.Item>
                                          </Dropdown.Menu>
                                        </Dropdown>
                                      </div>
                                      {
                                        item.has_voting &&
                                        <div className="ctext-reply-emoji d-flex gap-1 flex-wrap mb-2">
                                          <Link to="#!" className="badge bg-light text-body" onClick={() => setCountUp(countUp + 1)}>
                                            <span>👍</span><span>{countUp}</span>
                                          </Link>
                                          <Link to="#!" className="badge bg-light text-body" onClick={() => setCountDown(countDown + 1)}>
                                            <span>👎</span><span>{countDown}</span>
                                          </Link>
                                          <Link to="#!" className="badge bg-light text-body" onClick={() => setLikeMsg(likeMsg + 1)}>
                                            <span>🧐</span><span>{likeMsg}</span>
                                          </Link>
                                        </div>
                                      }
                                      <div className="conversation-name">
                                        <small className="text-muted time">
                                          {item.datetime}
                                        </small>{" "}
                                        <span className="text-success check-message-icon">
                                          <i className="bx bx-check-double"></i>
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </li>
                              )
                            })}
                        </React.Fragment>
                      )
                      )}
                    </ul>}
                </SimpleBar>

                <Alert variant='warning' dismissible className="copyclipboard-alert px-8 fade show " id="copyClipBoard" role="alert">
                  Message copied
                </Alert>
                {emojiPicker && <EmojiPicker onEmojiClick={onEmojiClick} width={250} height={382} />}

                <div className="chat-input-section p-3 border-top">
                  <form id="chatinput-form" className='shadow-lg p-2 rounded'>
                    <Row className="g-0 align-items-center">
                      <div className="col-auto">
                        <div className="chat-input-links me-2">
                          <div className="links-list-item">
                            <button
                              type="button"
                              className="btn btn-ghost-danger emoji-btn emoji-btn"
                              id="emoji-btn"
                              onClick={() => setemojiPicker(!emojiPicker)}
                            >
                              <i className="bx bx-smile align-middle"></i>
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="col">
                        <div className={`chat-input-feedback ${showError === true ? "show" : ""}`}>
                          Please Enter a Message
                        </div>
                        <Form.Control
                          type="text"
                          value={curMessage}
                          onKeyDown={onKeyPress}
                          onChange={e => setcurMessage(e.target.value)}
                          className="chat-input border-0"
                          id="chat-input"
                          placeholder="Type your message..."
                          autoComplete='off'
                        />
                      </div>
                      <div className="col-auto d-flex align-items-center justify-content-end gap-2">
                        <div className="chat-input-links">
                          {isRecording ? (
                            <Button type="button" variant='ghost-danger' onClick={stopRecognition}><i className="bi bi-mic"></i></Button>
                          ) : (
                            <Button type="button" variant='ghost-success' onClick={startRecognition}> <i className="bi bi-mic"></i></Button>
                          )}
                          <Button type="button" id="recordInProgressButton" className="btn btn-link btn-icon link-danger d-none"><i className="bi bi-mic-mute"></i></Button>
                        </div>
                        <div className="chat-input-links">
                          <label htmlFor="imageInput" className="btn btn-ghost-primary btn-icon"><i className="bi bi-image"></i></label>
                          <input type="file" id="imageInput" className="d-none" accept="image/png, image/gif, image/jpeg" onChange={handleImageChange} />
                        </div>
                        <Button
                          type="button"
                          variant='dark'
                          onClick={() => { addMessage(); setemojiPicker(false); setemojiArray(""); }}
                          className="chat-send waves-effect waves-light"
                        >
                          <i className="ph-paper-plane-right align-middle"></i>
                        </Button>
                      </div>
                    </Row>
                  </form>
                </div>

                <div className={reply ? "replyCard show" : "replyCard"}>
                  <Card className="mb-0">
                    <Card.Body className="py-3">
                      <div className="replymessage-block mb-0 d-flex align-items-start ms-3">
                        <div className="flex-grow-1">
                          <h5 className="conversation-name">{reply && reply.id === 1 ? reply.name : reply?.img ? "you" : "you"}</h5>
                          <p className="mb-0">{reply && reply.msg}
                            {reply !== undefined && <img id="tempImgFile" src={imgSrc} alt="" style={{ width: "150px", height: "auto" }} />}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          <button
                            type="button"
                            id="close_toggle"
                            className="btn btn-sm btn-link mt-n2 me-n3 fs-18"
                            onClick={() => setreply("")}
                          >
                            <i className="bx bx-x align-middle"></i>
                          </button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </div>

                {imgSrc && <div className={imgSrc ? "replyCard show" : "replyCard"}>
                  <Card className="mb-0">
                    <Card.Body>
                      <div className="replymessage-block mb-0 d-flex align-items-start">
                        <div className="flex-grow-1">
                          <h5 className="conversation-name">{''}</h5>
                          <p className="mb-0">
                            {imgSrc !== undefined && <img id="tempImgFile" src={imgSrc} alt="" style={{ width: "150px", height: "auto" }} />}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          <button
                            type="button"
                            id="close_toggle"
                            className="btn btn-sm btn-link mt-n2 me-n3 fs-18"
                            onClick={() => setImgSrc("")}
                          >
                            <i className="bx bx-x align-middle"></i>
                          </button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </div>}

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* modal */}
      <Modal fade centered size='sm' show={callingModal} onHide={handleShow} contentClassName="border-0 overflow-hidden">
        <Modal.Body className='py-5' style={{ height: "400px", backgroundSize: "cover", backgroundImage: `url(${small2})` }}>
          <div className="bg-overlay bg-primary bg-opacity-75"></div>
          <div className="d-flex align-items-center justify-content-center h-100">
            <div className="position-relative text-center">
              <img src={Chat_Box_Image || avatar} alt="" className="avatar-lg mx-auto d-block rounded-circle" />
              <div className="mt-4">
                <h4 className="text-white">{Chat_Box_Username || "Sophia Bethany"}</h4>
                <p className="text-white text-opacity-75">Calling ...</p>
                <div className={`hstack gap-2 justify-content-center ${recieveCall && "d-none"}`} id="incomingCall">
                  <Button variant='danger' className="btn-icon rounded-circle" onClick={handleShow}><i className="ph ph-phone-disconnect"></i></Button>
                  <Button variant='success' className="btn-icon rounded-circle" id="joinSimpleCall" onClick={() => setRecieveCall(!recieveCall)}><i className="bi bi-telephone"></i></Button>
                </div>
                <div className={`hstack gap-2 justify-content-center ${!recieveCall && "d-none"}`} id="recieveCall">
                  <Button variant='light' className="btn-icon rounded-circle"><i className="bi bi-mic-mute"></i></Button>
                  <Button variant='light' className="btn-icon rounded-circle"><i className="bi bi-volume-up"></i></Button>
                  <Button variant='danger' className="btn-icon rounded-circle" id="disconnectSimpleCall" onClick={handleShow}><i className="ph ph-phone-disconnect"></i></Button>
                  <Button variant='light' className="btn-icon rounded-circle"><i className="bi bi-person-plus"></i></Button>
                  <Button variant='light' className="btn-icon rounded-circle"><i className="bi bi-record2"></i></Button>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
      {/* Offcanvas */}

      <Offcanvas
        className="offcanvas-end border-0"
        show={show} // Set this to true or false based on your use case
        onHide={hideOffcanvas} // Implement hide function if needed
        backdrop={false} // Set to "false" if you want to disable backdrop
        tabIndex={-1}
        placement='end'
        id="userProfileCanvasExample"
      >
        <Offcanvas.Header closeButton>
          <h5 className="offcanvas-title mb-0" id="offcanvasExampleLabel">
            Contact Info
          </h5>
        </Offcanvas.Header>
        <Offcanvas.Body className="profile-offcanvas p-0">
          <div className="text-center p-4">
            <img
              src={Chat_Box_Image || userDummy}
              alt=""
              className="avatar-xl img-thumbnail rounded-circle mx-auto profile-img"
            />
            <div className="mt-3">
              <h5 className="mb-1">
                <Link to="#" className="link-primary username">
                  {Chat_Box_Username || "Joel Bird"}
                </Link>
              </h5>
              <p className="text-muted">
                <i className={`ri-checkbox-blank-circle-fill me-1 align-bottom fs-2xs ${Chat_Box_Status === "Online" ? "text-success" : "text-warning"}`}></i>
                {Chat_Box_Status || "Online"}
              </p>
            </div>

            <div className="d-flex gap-2 justify-content-center">
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip>Message</Tooltip>}
              >
                <button className="btn avatar-xs p-0">
                  <span className="avatar-title rounded bg-danger-subtle text-danger">
                    <i className="ri-question-answer-line"></i>
                  </span>
                </button>
              </OverlayTrigger>

              <OverlayTrigger
                placement="top"
                overlay={<Tooltip>Favorite</Tooltip>}
              >
                <button type="button" className="btn avatar-xs p-0">
                  <span className="avatar-title rounded bg-warning-subtle text-warning">
                    <i className="ri-star-line"></i>
                  </span>
                </button>
              </OverlayTrigger>

              <OverlayTrigger
                placement="top"
                overlay={<Tooltip>Phone</Tooltip>}
              >
                <button type="button" className="btn avatar-xs p-0">
                  <span className="avatar-title rounded bg-secondary-subtle text-secondary">
                    <i className="ri-phone-line"></i>
                  </span>
                </button>
              </OverlayTrigger>

              <Dropdown>
                <Dropdown.Toggle variant="avatar-xs p-0" id="dropdown-basic" className='arrow-none'>
                  <span className="avatar-title bg-light text-body rounded">
                    <i className="ri-more-fill"></i>
                  </span>
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item href="#">
                    <i className="ri-inbox-archive-line align-bottom text-muted me-2"></i>Archive
                  </Dropdown.Item>
                  <Dropdown.Item href="#">
                    <i className="ri-mic-off-line align-bottom text-muted me-2"></i>Muted
                  </Dropdown.Item>
                  <Dropdown.Item href="#">
                    <i className="ri-delete-bin-5-line align-bottom text-muted me-2"></i>Delete
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>

          <div className="border-top border-2 border-top-dashed p-3">
            <h5 className="fs-lg mb-3">Personal Information</h5>
            <div className="d-flex align-items-center gap-2 mb-2">
              <div className="avatar-xs flex-shrink-0">
                <div className="avatar-title bg-light text-body rounded">
                  <i className="bi bi-telephone"></i>
                </div>
              </div>
              <div className="flex-grow-1">
                <p className="text-muted fw-medium fs-xs mb-1">Number</p>
                <h6 className="fs-sm">+(256) 2451 8974</h6>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <div className="avatar-xs flex-shrink-0">
                <div className="avatar-title bg-light text-body rounded">
                  <i className="bi bi-envelope"></i>
                </div>
              </div>
              <div className="flex-grow-1">
                <p className="text-muted fw-medium fs-xs mb-1">Email</p>
                <h6 className="fs-sm">joelbird@gmail.com</h6>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <div className="avatar-xs flex-shrink-0">
                <div className="avatar-title bg-light text-body rounded">
                  <i className="bi bi-skype"></i>
                </div>
              </div>
              <div className="flex-grow-1">
                <p className="text-muted fw-medium fs-xs mb-1">Skype</p>
                <h6 className="fs-sm">@joel_bird</h6>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2">
              <div className="avatar-xs flex-shrink-0">
                <div className="avatar-title bg-light text-body rounded">
                  <i className="bi bi-geo-alt"></i>
                </div>
              </div>
              <div className="flex-grow-1">
                <p className="text-muted fw-medium fs-xs mb-1">Location</p>
                <h6 className="fs-sm">California, USA</h6>
              </div>
            </div>
          </div>

          <div className="border-top border-2 border-top-dashed p-3">
            <Link to="#!" className="text-muted float-end">See All</Link>
            <h5 className="fs-md mb-3">Media</h5>

            <div className="row g-2">
              <div className="col-3">
                <Link to="#!"><img src={small1} alt="" className="img-thumbnail border-1" /></Link>
              </div>
              <div className="col-3">
                <Link to="#!"><img src={small2} alt="" className="img-thumbnail border-1" /></Link>
              </div>
              <div className="col-3">
                <Link to="#!"><img src={small3} alt="" className="img-thumbnail border-1" /></Link>
              </div>
            </div>
          </div>

          <div className="border-top border-2 border-top-dashed p-3">
            <Link to="#!" className="text-muted float-end">See All</Link>
            <h5 className="fs-md mb-3">Recent Files <Badge bg="success" text="white" className="align-middle ms-1">8</Badge></h5>

            <div className="vstack gap-2">
              {
                (offcanvasdata || []).map((item: any, key: any) => (
                  <div className="d-flex align-items-center" key={key}>
                    <div className="flex-shrink-0 avatar-xs me-2">
                      <div className={`avatar-title bg-${item.icon} rounded`}>
                        <i className="bi bi-file-earmark-richtext"></i>
                      </div>
                    </div>
                    <div className="flex-grow-1 overflow-hidden">
                      <h5 className="fs-sm fw-medium text-truncate mb-1">{item.head}</h5>
                      <p className="text-muted fs-xs mb-0">{item.size}</p>
                    </div>
                    <div className="flex-shrink-0 ms-3">
                      <div className="d-flex gap-2">
                        <div>
                          <Button variant="link" className="text-muted px-1">
                            <i className="bi bi-download"></i>
                          </Button>
                        </div>
                        <Dropdown>
                          <Dropdown.Toggle variant="a" id="dropdown-basic-button" className="text-muted px-1 arrow-none" role="button">
                            <i className="bi bi-three-dots"></i>
                          </Dropdown.Toggle>
                          <Dropdown.Menu className="dropdown-menu-end">
                            <Dropdown.Item href="#" className="d-flex align-items-center justify-content-between">
                              Share <i className="bi bi-share ms-2 text-muted"></i>
                            </Dropdown.Item>
                            <Dropdown.Item href="#" className="d-flex align-items-center justify-content-between">
                              Bookmark <i className="bi bi-bookmarks text-muted ms-2"></i>
                            </Dropdown.Item>
                            <Dropdown.Divider />
                            <Dropdown.Item href="#" className="d-flex align-items-center justify-content-between">
                              Delete <i className="bi bi-trash3 ms-2 text-muted"></i>
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </div>
                  </div>
                ))
              }

            </div>
          </div>
        </Offcanvas.Body>
      </Offcanvas>

    </React.Fragment >
  )
}

export default Userchat