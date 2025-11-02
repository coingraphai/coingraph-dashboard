import BreadCrumb from 'Common/BreadCrumb'
import React, { useEffect, useRef, useState } from 'react'
import { Card, Container } from 'react-bootstrap'
import Sidebar from './Sidebar'
import Userchat from './Userchat';

//import images
import avatar2 from "assets/images/users/avatar-2.jpg";

// redux
import { createSelector } from 'reselect';
import { useDispatch, useSelector } from 'react-redux';
import {
  getDirectChat as onGetDirectChat,
  getMessages,
  getChannels as onGetChannels,
  addMessage as onAddMessage,
  deleteMessage as onDeleteMessage,
  addChannel as onAddChannel,
  deleteChannel as onDeleteChannel
} from "slices/Chat/thunk";

const Singlechat = () => {

  document.title = "Chat | Judia - Admin & Dashboard Template"

  const dispatch = useDispatch<any>();

  const [currentRoomId, setCurrentRoomId] = useState<any>(1);
  const [channelsRoomId, setChannelsRoomId] = useState<number>();

  const [Chat_Box_Username, setChat_Box_Username] = useState<string>("Joel Bird");
  const [Chat_Box_Image, setChat_Box_Image] = useState<string>(avatar2);
  const [Chat_Box_Status, setChat_Box_Status] = useState<any>("Online");

  const selectChat = createSelector(
    (state: any) => state.Chat,
    (chat) => ({
      chats: chat.chats,
      messages: chat.messages,
      channels: chat.channels,
      loading: chat.loading
    })
  );

  const { chats, messages, channels, loading } = useSelector(selectChat);

  useEffect(() => {
    dispatch(onGetDirectChat());
    dispatch(onGetChannels(channelsRoomId));
    dispatch(getMessages(currentRoomId));
  }, [dispatch, currentRoomId, channelsRoomId]);

  const userChatShow: any = useRef();

  // store channel and connection data
  const combinedData: any = channelsRoomId ? channels : messages;

  const handleChangeChat = (value: any) => {
    setChat_Box_Username(value.name);
    setChat_Box_Image(value.avatar);
    setChat_Box_Status(value.status)
    if (value.isconnection) {
      dispatch(onGetChannels(value.id))
      setChannelsRoomId(value.id)
      setCurrentRoomId(0)
    } else {
      dispatch(getMessages(value.id));
      setCurrentRoomId(value.id);
      setChannelsRoomId(0)
    }

    if (window.innerWidth < 991) {
      userChatShow.current.classList.add("user-chat-show");
    }

    //removes unread badge if user clicks
    var unread: any = document.getElementById("unread-msg-user" + value.id);
    if (unread) {
      unread.style.display = "none";
    }
  }

  const backToUserChat = () => {
    userChatShow.current.classList.remove("user-chat-show");
  }

  // search user

  const searchUsers = () => {
    const input = document.getElementById("search-user") as HTMLInputElement;
    const filter = input.value.toUpperCase();
    const userList = document.getElementsByClassName("users-list");

    Array.prototype.forEach.call(userList, (el: HTMLElement) => {
      const li = el.getElementsByTagName("li");

      for (let i = 0; i < li.length; i++) {
        const a = li[i].getElementsByTagName("a")[0];
        const txtValue = a.textContent || a.innerText;

        if (txtValue.toUpperCase().indexOf(filter) > -1) {
          li[i].style.display = "";
        } else {
          li[i].style.display = "none";
        }
      }
    });
  };

  // search message

  return (
    <React.Fragment>
      <Container fluid={true}>
        <BreadCrumb title="Chat" pageTitle="Chat" iscustombreadcrumb={true} isAppOne={true} isSingleChat={true} searchUsers={searchUsers} />

        <Card>
          <Card.Body className="p-0">
            <div className="chat-wrapper d-lg-flex">

              {/* Sidebar */}
              <Sidebar chats={chats} loading={loading} handleChangeChat={handleChangeChat} Chat_Box_Username={Chat_Box_Username} />

              {/* User Chat */}
              <Userchat
                loading={loading}
                Chat_Box_Image={Chat_Box_Image}
                Chat_Box_Username={Chat_Box_Username}
                Chat_Box_Status={Chat_Box_Status}
                combinedData={combinedData}
                getMessages={getMessages}
                onAddMessage={onAddMessage}
                onAddChannel={onAddChannel}
                onDeleteChannel={onDeleteChannel}
                setCurrentRoomId={setCurrentRoomId}
                channelsRoomId={channelsRoomId}
                onDeleteMessage={onDeleteMessage}
                userChatShow={userChatShow}
                backToUserChat={backToUserChat}
              />

            </div>
          </Card.Body>
        </Card>

      </Container>
    </React.Fragment>
  )
}

export default Singlechat