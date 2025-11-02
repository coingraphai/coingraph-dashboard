import { createAsyncThunk } from "@reduxjs/toolkit";

//Include Both Helper File with needed methods
import {
  getDirectChat as getDirectChatApi,
  getMessages as getMessagesApi,
  getChannels as getChannelsApi,
  addMessage as addMessageApi,
  addChannel as addChannelApi,
  deleteChannel as deleteChannelApi,
  deleteMessage as deleteMessageApi,
  getModal as getModalApi,
  addModal as addModalApi,
  deleteModal as deleteModalApi,
  getVideoChat as getVideoChatApi,
  addVideoChat as addVideoChatApi
} from "../../helpers/fakebackend_helper";

export const getDirectChat = createAsyncThunk("chat/getDirectChat", async () => {
  try {
    const response = getDirectChatApi();
    return response;
  } catch (error) {
    return error;
  }
});

// message

export const getMessages = createAsyncThunk("chat/getMessages", async (roomId: any) => {
  try {
    const response = getMessagesApi(roomId);
    const data = await response;
    return data;
  } catch (error) {
    return error;
  }
});


export const addMessage = createAsyncThunk("chat/addMessage", async (message: any) => {
  try {
    const response = addMessageApi(message);
    const data = await response;
    return data;
  } catch (error) {
    return error;
  }
});

export const deleteMessage = createAsyncThunk("chat/deleteMessage", async (message: any) => {
  try {
    const response = deleteMessageApi(message);
    const data = await response;
    return data;
  } catch (error) {
    return error;
  }
});

//channel

export const getChannels = createAsyncThunk("chat/getChannels", async (roomId: any) => {
  try {
    const response = getChannelsApi(roomId);
    return response;
  } catch (error) {
    return error;
  }
});

export const addChannel = createAsyncThunk("chat/addChannel", async (channel: any) => {
  try {
    const response = addChannelApi(channel);
    const data = await response;
    return data;
  } catch (error) {
    return error;
  }
});

export const deleteChannel = createAsyncThunk("chat/deleteChannel", async (channel: any) => {
  try {
    const response = deleteChannelApi(channel);
    const data = await response;
    return data;
  } catch (error) {
    return error;
  }
});

// video Conference

export const getModal = createAsyncThunk("chat/getModal", async () => {
  try {
    const response = getModalApi();
    return response;
  } catch (error) {
    return error;
  }
});

export const addModal = createAsyncThunk("chat/addModal", async (modal: any) => {
  try {
    const response = addModalApi(modal);
    const data = await response;
    return data;
  } catch (error) {
    return error;
  }
});

export const deleteModal = createAsyncThunk("chat/deleteModal", async (modal: any) => {
  try {
    const response = deleteModalApi(modal);
    const data = await response;
    return data;
  } catch (error) {
    return error;
  }
});

//video chat
export const getVideoChat = createAsyncThunk("chat/getVideoChat", async () => {
  try {
    const response = getVideoChatApi();
    return response;
  } catch (error) {
    return error;
  }
});

export const addVideoChat = createAsyncThunk("chat/addVideoChat", async (chat: any) => {
  try {
    const response = addVideoChatApi(chat);
    const data = await response;
    return data;
  } catch (error) {
    return error;
  }
});