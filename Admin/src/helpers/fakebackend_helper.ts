import { APIClient } from "./api_helper";

import * as url from "./url_helper"

const api = new APIClient();
// Gets the logged in user data from local session

// Gets the logged in user data from local session
export const getLoggedInUser = () => {
  const user = sessionStorage.getItem("user");
  if (user) return JSON.parse(user);
  return null;
};

// is user is logged in
export const isUserAuthenticated = () => {
  return getLoggedInUser() !== null;
};

// Register Method
export const postFakeRegister = (data: any) => api.create(url.POST_FAKE_REGISTER, data);

// Login Method
export const postFakeLogin = (data: any) => api.create(url.POST_FAKE_LOGIN, data);

// postForgetPwd
export const postFakeForgetPwd = (data: any) => api.create(url.POST_FAKE_PASSWORD_FORGET, data);

// Edit profile
export const postJwtProfile = (data: any) => api.create(url.POST_EDIT_JWT_PROFILE, data);

export const postFakeProfile = (data: any) => api.update(url.POST_EDIT_PROFILE + '/' + data.idx, data);

// Register Method
export const postJwtRegister = (url: any, data: any) => {
  return api.create(url, data)
    .catch((err: any) => {
      var message;
      if (err.response && err.response.status) {
        switch (err.response.status) {
          case 404:
            message = "Sorry! the page you are looking for could not be found";
            break;
          case 500:
            message = "Sorry! something went wrong, please contact our support team";
            break;
          case 401:
            message = "Invalid credentials";
            break;
          default:
            message = err[1];
            break;
        }
      }
      throw message;
    });
};

// Login Method
export const postJwtLogin = (data: any) => api.create(url.POST_FAKE_JWT_LOGIN, data);

// postForgetPwd
export const postJwtForgetPwd = (data: any) => api.create(url.POST_FAKE_JWT_PASSWORD_FORGET, data);

// postSocialLogin
export const postSocialLogin = (data: any) => api.create(url.SOCIAL_LOGIN, data);

// Dashboard ecommerce ---------------
// Traffic Source
export const getTodayTrafficSourceData = () => api.get(url.GET_TODAYTRAFFIC_DATA, null);
export const getLastWeekTrafficSourceData = () => api.get(url.GET_LASTWEEKTRAFFIC_DATA, null);
export const getLastMonthTrafficSourceData = () => api.get(url.GET_LASTMONTHTRAFFIC_DATA, null);
export const getCurrentYearTrafficSourceData = () => api.get(url.GET_CURRENTYEARTRAFFIC_DATA, null);


// Calendar --------------

// get Events
export const getEvents = () => api.get(url.GET_EVENTS, null);

// get Events
export const getCategories = () => api.get(url.GET_CATEGORIES, null);

// get Upcomming Events
export const getUpCommingEvent = () => api.get(url.GET_UPCOMMINGEVENT, null);

// add Events
export const addNewEvent = (event: any) => api.create(url.ADD_NEW_EVENT, event);

// update Event
export const updateEvent = (event: any) => api.update(url.UPDATE_EVENT, event);

// delete Event
export const deleteEvent = (event: any) => api.delete(url.DELETE_EVENT, { headers: { event } });


// Dashboard ecommerce ----------------
// Real Time Chart

export const getTodayRealTimeData = () => api.get(url.GET_TODAYREALTIME_DATA, null);
export const getLastWeekRealTimeData = () => api.get(url.GET_LASTWEEKREALTIME_DATA, null);
export const getLastMonthRealTimeData = () => api.get(url.GET_LASTMONTHREALTIME_DATA, null);
export const getCurrentYearRealTimeData = () => api.get(url.GET_CURRENTYEARREALTIME_DATA, null);



// Dashboard analytics
// weekly visitors Chart

export const getCurrentYearVisitor = () => api.get(url.GET_CURRENTYEARVISITOR_DATA, null);
export const getLastYearVisitor = () => api.get(url.GET_LASTTYEARVISITOR_DATA, null);

// sales funnel chart

export const getThisYearFunnel = () => api.get(url.GET_THISYEARSALESFUNNEL_DATA, null);
export const getLastYearFunnel = () => api.get(url.GET_LASTYEARSALESFUNNEL_DATA, null);

// Audience Sessions by Country
export const getAudienceSessionsThis = () => api.get(url.GET_SESSIONS_THIS, null);
export const getAudienceSessionsLast = () => api.get(url.GET_SESSIONS_LAST, null);

// Traffic Channel
export const getTrafficChannelCurrent = () => api.get(url.GET_TRAFFIC_CHANNEL_CURRENT, null);
export const getTrafficChannelLast = () => api.get(url.GET_TRAFFIC_CHANNEL__LAST, null);
// Chat ----------------

// get Chat
export const getDirectChat = () => api.get(url.GET_DIRECT_CHAT, null);

// get Messages
export const getMessages = (roomId: any) => api.get(`${url.GET_MESSAGES}/${roomId}`, { params: { roomId } });

// add Message
export const addMessage = (message: any) => api.create(url.ADD_MESSAGE, message);


// delete Message
export const deleteMessage = (message: any) => api.delete(url.DELETE_MESSAGE, { headers: { message } });

// add Channel
export const addChannel = (channel: any) => api.create(url.ADD_CHANNEL, channel);

// delete channel
export const deleteChannel = (channel: any) => api.delete(url.DELETE_CHANNEL, { headers: { channel } });

// get Channels
// export const getChannels = () => api.get(url.GET_CHANNELS, null);
export const getChannels = (roomId: any) => api.get(`${url.GET_CHANNELS}/${roomId}`, { params: { roomId } });


// video Conference
// get modal
export const getModal = () => api.get(url.GET_MODAL, null);
export const addModal = (modal: any) => api.create(url.ADD_MODAL, modal);
export const deleteModal = (modal: any) => api.delete(url.DELETE_MODAL, { headers: { modal } });

// video chate
export const getVideoChat = () => api.get(url.GET_VIDEO_CHAT, null);
export const addVideoChat = (chat: any) => api.create(url.ADD_VIDEO_CHAT, chat);



// Crypto ---------------
export const getCrypto = () => api.get(url.GET_CRYPTO, null);
export const addNewCrypto = (data: any) => api.create(url.ADD_NEW_CRYPTO, data);
export const updateCrypto = (data: any) => api.update(url.UPDATE_CRYPTO, data);
export const deleteCrypto = (data: any) => api.delete(url.DELETE_CRYPTO, { headers: { data } });

// Transaction

export const getTransaction = () => api.get(url.GET_TRANSACTION, null);
export const getIco = () => api.get(url.GET_ICO, null);

// Customer
export const getListview = () => api.get(url.GET_CUSTOMER_LIST, null);
export const addListview = (data: any) => api.create(url.ADD_CUSTOMER_LIST, data);
export const updateListview = (data: any) => api.update(url.UPDATE_CUSTOMER_LIST, data);
export const deleteListview = (id: any) => api.delete(url.DELETE_CUSTOMER_LIST, { headers: { id } });

export const getOverview = () => api.get(url.GET_CUSTOMER_OVER, null);

// Invoice

export const getInvoiceTabledata = () => api.get(url.GET_INVOICE_TABLE, null);
export const addInvoiceTabledata = (data: any) => api.create(url.ADD_INVOICE_TABLE, data);
export const updateInvoiceTabledata = (data: any) => api.update(url.UPDATE_INVOICE_TABLE, data);
export const deleteInvoiceTable = (id: any) => api.delete(url.DELETE_INVOICE_TABLE, { headers: { id } });

// Notes
export const getNotes = () => api.get(url.GET_NOTES, null);
export const addNotes = (data: any) => api.create(url.ADD_NOTES, data);
export const updateNotes = (data: any) => api.update(url.UPDATE_NOTES, data);
export const deleteNotes = (id: any) => api.delete(url.DELETE_NOTES, { headers: { id } });

//todo
export const getToDoList = () => api.get(url.GET_TODO_LIST, null);
export const addToDo = (data: any) => api.create(url.ADD_TODO_LIST, data);
export const updateToDo = (data: any) => api.update(url.UPDATE_TODO_LIST, data);
export const deleteToDo = (id: any) => api.delete(url.DELETE_TODO, { headers: { id } });

//todo Insights
export const getTodoInsights = () => api.get(url.GET_INSIGHTS, null);
export const addToDoInsights = (data: any) => api.create(url.ADD_INSIGHTS, data);

// todo project
export const getTodoProjects = () => api.get(url.GET_PROJECT, null);
export const addToDoProjects = (data: any) => api.create(url.ADD_PROJECT, data);

// FileManager

export const getFileManage = () => api.get(url.GET_FILEMANAGER_LIST, null);
export const addFileManage = (data: any) => api.create(url.ADD_FILEMANAGER_LIST, data);
export const updateFileManage = (data: any) => api.update(url.UPDATE_FILEMANAGER_LIST, data);
export const deleteFileManage = (id: any) => api.delete(url.DELETE_FILEMANAGER_LIST, { headers: { id } });

// add folder 
export const getfolder = () => api.get(url.GET_FOLDER, null);
export const addfolder = (data: any) => api.create(url.ADD_FOLDER, data);
