import axios from "axios";
import MockAdapter from "axios-mock-adapter";

import * as url from "../url_helper"

import accessToken from "../jwt-token-access/accessToken";

import {
  trafficSourceToday, trafficSourceLastWeek, trafficSourceLastMonth, trafficSourceCurrentYear,
  realTimeToday, realTimeLastWeek, realTimeLastMonth, realTimeCurrentYear,
  weeklyVisitorCurrentYear, WeeklyVisitorLastYear,
  SalesFunnelThisYear, SalesFunnelLastYear,
  AudienceThatYear, AudienceThisYear, TrafficChannellast, TrafficChannelthis, calenderDefaultCategories, channeldata, chatdata, defaultevent, events, filetabledata, folderData, followdata, icodata, insights, invoicetable, listviewdata, markettabledata, messages, modaldata, notedata, project, todoList, transactiodata, videoChat
} from "Common/data";

let users = [
  {
    uid: 1,
    username: "admin",
    role: "admin",
    password: "123456",
    email: "admin@themesbrand.com",
  },
];

const fakeBackend = () => {
  // This sets the mock adapter on the default instance
  const mock = new MockAdapter(axios, { onNoMatch: "passthrough" });
  mock.onPost("/post-jwt-register").reply((config: any) => {
    const user = JSON.parse(config["data"]);
    users.push(user);

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve([200, user]);
      });
    });
  });

  mock.onPost("/post-jwt-login").reply((config: any) => {
    const user = JSON.parse(config["data"]);
    const validUser = users.filter(
      usr => usr.email === user.email && usr.password === user.password
    );

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (validUser["length"] === 1) {
          // You have to generate AccessToken by jwt. but this is fakeBackend so, right now its dummy
          const token = accessToken;

          // JWT AccessToken
          const tokenObj = { accessToken: token }; // Token Obj
          const validUserObj = { ...validUser[0], ...tokenObj }; // validUser Obj

          resolve([200, validUserObj]);
        } else {
          reject([
            400,
            "Username and password are invalid. Please enter correct username and password",
          ]);
        }
      });
    });
  });

  mock.onPost("/post-jwt-profile").reply((config: any) => {
    const user = JSON.parse(config["data"]);
    const validUser = users.filter(usr => usr.uid === user.idx);

    const one = config.headers;
    let finalToken = one?.Authorization;

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Verify Jwt token from header.Authorization
        if (finalToken === accessToken) {
          if (validUser["length"] === 1) {
            let objIndex;

            //Find index of specific object using findIndex method.
            objIndex = users.findIndex(obj => obj.uid === user.idx);

            //Update object's name property.
            users[objIndex].username = user.username;

            // Assign a value to locastorage
            sessionStorage.removeItem("authUser");
            sessionStorage.setItem("authUser", JSON.stringify(users[objIndex]));

            resolve([200, "Profile Updated Successfully"]);
          } else {
            reject([400, "Something wrong for edit profile"]);
          }
        } else {
          reject([400, "Invalid Token !!"]);
        }
      });
    });
  });

  // mock.onPost(url.POST_EDIT_PROFILE).reply((config: any) => {
  //   const user = JSON.parse(config["data"]);

  //   const validUser = users.filter(usr => usr.uid === user.idx);
  //   return new Promise((resolve, reject) => {

  //     setTimeout(() => {
  //       if (validUser["length"] === 1) {
  //         let objIndex;

  //         //Find index of specific object using findIndex method.
  //         objIndex = users.findIndex(obj => obj.uid === user.idx);

  //         //Update object's name property.
  //         users[objIndex].username = user.username;

  //         // Assign a value to locastorage
  //         sessionStorage.removeItem("authUser");
  //         sessionStorage.setItem("authUser", JSON.stringify(users[objIndex]));

  //         resolve([200, user]);
  //       } else {
  //         reject([400, "Something wrong for edit profile"]);
  //       }
  //     });
  //   });
  // });

  mock.onPost("/jwt-forget-pwd").reply((config: any) => {
    // User needs to check that user is eXist or not and send mail for Reset New password

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve([200, "Check you mail and reset your password."]);
      });
    });
  });

  mock.onPost("/social-login").reply((config: any) => {
    const user = JSON.parse(config["data"]);

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (user && user.token) {
          // You have to generate AccessToken by jwt. but this is fakeBackend so, right now its dummy
          const token = accessToken;

          // JWT AccessToken
          const tokenObj = { accessToken: token }; // Token Obj
          const validUserObj = { ...user[0], ...tokenObj }; // validUser Obj

          resolve([200, validUserObj]);
        } else {
          reject([
            400,
            "Username and password are invalid. Please enter correct username and password",
          ]);
        }
      });
    });
  });

  // sales by traffic source

  mock.onGet(url.GET_TODAYTRAFFIC_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (trafficSourceToday) {
          // Passing fake JSON data as response
          resolve([200, trafficSourceToday]);
        } else {
          reject([400, "Cannot get Traffic Source Today Chart  Data"]);
        }
      });
    });
  });
  mock.onGet(url.GET_LASTWEEKTRAFFIC_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (trafficSourceLastWeek) {
          // Passing fake JSON data as response
          resolve([200, trafficSourceLastWeek]);
        } else {
          reject([400, "Cannot get Traffic Source Last Week Chart  Data"]);
        }
      });
    });
  });
  mock.onGet(url.GET_LASTMONTHTRAFFIC_DATA).reply(() => {
    return new Promise((resolve, reject) => {

      setTimeout(() => {
        if (trafficSourceLastMonth) {
          // Passing fake JSON data as response
          resolve([200, trafficSourceLastMonth]);
        } else {
          reject([400, "Cannot get Traffic Source Last Month Chart  Data"]);
        }
      });
    });
  });
  mock.onGet(url.GET_CURRENTYEARTRAFFIC_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (trafficSourceCurrentYear) {
          // Passing fake JSON data as response
          resolve([200, trafficSourceCurrentYear]);
        } else {
          reject([400, "Cannot get Traffic Source Year Chart  Data"]);
        }
      });
    });
  });


  // real time sales chart

  mock.onGet(url.GET_TODAYREALTIME_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (realTimeToday) {
          // Passing fake JSON data as response
          resolve([200, realTimeToday]);
        } else {
          reject([400, "Cannot get Real Time Sale Today Chart  Data"]);
        }
      });
    });
  });
  mock.onGet(url.GET_LASTWEEKREALTIME_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (realTimeLastWeek) {
          // Passing fake JSON data as response
          resolve([200, realTimeLastWeek]);
        } else {
          reject([400, "Cannot get Real Time Sale Last Week Chart  Data"]);
        }
      });
    });
  });
  mock.onGet(url.GET_LASTMONTHREALTIME_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (realTimeLastMonth) {
          // Passing fake JSON data as response
          resolve([200, realTimeLastMonth]);
        } else {
          reject([400, "Cannot get Real Time Sale Last Month Chart  Data"]);
        }
      });
    });
  });
  mock.onGet(url.GET_CURRENTYEARREALTIME_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (realTimeCurrentYear) {
          // Passing fake JSON data as response
          resolve([200, realTimeCurrentYear]);
        } else {
          reject([400, "Cannot get Real Time Sale Year Chart  Data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_EVENTS).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (events) {
          // Passing fake JSON data as response
          const data = [...defaultevent];
          resolve([200, data]);
        } else {
          reject([400, "Cannot get events"]);
        }
      });
    });
  });

  mock.onGet(url.GET_CATEGORIES).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (calenderDefaultCategories) {
          // Passing fake JSON data as response
          resolve([200, calenderDefaultCategories]);
        } else {
          reject([400, "Cannot get categories"]);
        }
      });
    });
  });

  mock.onGet(url.GET_UPCOMMINGEVENT).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (defaultevent) {
          // Passing fake JSON data as response
          resolve([200, defaultevent]);
        } else {
          reject([400, "Cannot get upcomming events"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_NEW_EVENT).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add event"]);
        }
      });
    });
  });

  mock.onPatch(url.UPDATE_EVENT).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update event"]);
        }
      });
    });
  });

  mock.onDelete(url.DELETE_EVENT).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          resolve([200, config.headers.event]);
        } else {
          reject([400, "Cannot delete event"]);
        }
      });
    });
  });


  // weekly visitors chart

  mock.onGet(url.GET_CURRENTYEARVISITOR_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (weeklyVisitorCurrentYear) {

          // Passing fake JSON data as response
          resolve([200, weeklyVisitorCurrentYear]);
        } else {
          reject([400, "Cannot get weekly visitor Current year Chart  Data"]);
        }
      });
    });
  });
  mock.onGet(url.GET_LASTTYEARVISITOR_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (WeeklyVisitorLastYear) {
          // Passing fake JSON data as response
          resolve([200, WeeklyVisitorLastYear]);
        } else {
          reject([400, "Cannot get Weekly Visitor Last Year Chart  Data"]);
        }
      });
    });
  });

  // sales funnel chart

  mock.onGet(url.GET_THISYEARSALESFUNNEL_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (SalesFunnelThisYear) {
          // Passing fake JSON data as response
          resolve([200, SalesFunnelThisYear]);
        } else {
          reject([400, "Cannot get Sales Funnel This Year Chart  Data"]);
        }
      });
    });
  });
  mock.onGet(url.GET_LASTYEARSALESFUNNEL_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (SalesFunnelLastYear) {
          // Passing fake JSON data as response
          resolve([200, SalesFunnelLastYear]);
        } else {
          reject([400, "Cannot get Sales Funnel Last Year Chart  Data"]);
        }
      });
    });
  });

  // Audience Sessions by Country

  mock.onGet(url.GET_SESSIONS_THIS).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (AudienceThisYear) {
          // Passing fake JSON data as response
          resolve([200, AudienceThisYear]);
        } else {
          reject([400, "Cannot get Sales Funnel Last Year Chart  Data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_SESSIONS_LAST).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (AudienceThatYear) {
          // Passing fake JSON data as response
          resolve([200, AudienceThatYear]);
        } else {
          reject([400, "Cannot get Sales Funnel Last Year Chart  Data"]);
        }
      });
    });
  });

  // Traffic Channel

  mock.onGet(url.GET_TRAFFIC_CHANNEL_CURRENT).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (TrafficChannelthis) {
          // Passing fake JSON data as responses
          resolve([200, TrafficChannelthis]);
        } else {
          reject([400, "Cannot get Sales Funnel Last Year Chart  Data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_TRAFFIC_CHANNEL__LAST).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (TrafficChannellast) {
          // Passing fake JSON data as response
          resolve([200, TrafficChannellast]);
        } else {
          reject([400, "Cannot get Sales Funnel Last Year Chart  Data"]);
        }
      });
    });
  });

  // Chat
  mock.onGet(url.GET_DIRECT_CHAT).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (chatdata) {
          // Passing fake JSON data as response
          resolve([200, chatdata]);
        } else {
          reject([400, "Cannot get direct contact"]);
        }
      });
    });
  });


  mock.onGet(new RegExp(`${url.GET_MESSAGES}/*`)).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (messages) {
          // Passing fake JSON data as response
          const { params } = config;
          const filteredMessages = messages.filter(
            msg => msg.roomId === params.roomId
          );
          resolve([200, filteredMessages]);
        } else {
          reject([400, "Cannot get messages"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_MESSAGE).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config.data) {
          // Passing fake JSON data as response
          resolve([200, config.data]);
        } else {
          reject([400, "Cannot add message"]);
        }
      });
    });
  });

  mock.onDelete(url.DELETE_MESSAGE).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          // Passing fake JSON data as response
          resolve([200, config.headers.message]);
        } else {
          reject([400, "Cannot delete message"]);
        }
      });
    });
  });

  mock.onGet(new RegExp(`${url.GET_CHANNELS}/*`)).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (channeldata) {
          const { params } = config;
          const filteredMessages = channeldata.filter(
            msg => msg.id === params.roomId
          );
          // Passing fake JSON data as response
          resolve([200, filteredMessages]);
        } else {
          reject([400, "Cannot get Channels"]);
        }
      });
    });
  });

  // video conference
  mock.onGet(url.GET_MODAL).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (modaldata) {
          // Passing fake JSON data as response
          resolve([200, modaldata]);
        } else {
          reject([400, "Cannot get participant"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_MODAL).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config.data) {
          // Passing fake JSON data as response
          resolve([200, config.data]);
        } else {
          reject([400, "Cannot add participant"]);
        }
      });
    });
  });

  mock.onDelete(url.DELETE_MODAL).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          // Passing fake JSON data as response
          resolve([200, config.headers.modal]);
        } else {
          reject([400, "Cannot delete participant"]);
        }
      });
    });
  });

  // video chate
  mock.onGet(url.GET_VIDEO_CHAT).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (videoChat) {
          // Passing fake JSON data as response
          resolve([200, videoChat]);
        } else {
          reject([400, "Cannot get participant"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_VIDEO_CHAT).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config.data) {
          // Passing fake JSON data as response
          resolve([200, config.data]);
        } else {
          reject([400, "Cannot add participant"]);
        }
      });
    });
  });
  // Crypto

  mock.onGet(url.GET_CRYPTO).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (markettabledata) {
          // Passing fake JSON data as response
          resolve([200, markettabledata]);
        } else {
          reject([400, "Cannot get order Data"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_NEW_CRYPTO).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add event"]);
        }
      });
    });
  });

  mock.onPut(url.UPDATE_CRYPTO).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update event"]);
        }
      });
    });
  });

  mock.onPatch(url.UPDATE_CRYPTO).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update event"]);
        }
      });
    });
  });


  mock.onDelete(url.DELETE_CRYPTO).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          resolve([200, config.headers.data]);
        } else {
          reject([400, "Cannot delete event"]);
        }
      });
    });
  });

  // transaction

  mock.onGet(url.GET_TRANSACTION).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (transactiodata) {
          // Passing fake JSON data as response
          resolve([200, transactiodata]);
        } else {
          reject([400, "Cannot get order Data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_ICO).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (icodata) {
          // Passing fake JSON data as response
          resolve([200, icodata]);
        } else {
          reject([400, "Cannot get order Data"]);
        }
      });
    });
  });


  // Customer 
  // Listview
  mock.onGet(url.GET_CUSTOMER_LIST).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (listviewdata) {
          // Passing fake JSON data as response
          resolve([200, listviewdata]);
        } else {
          reject([400, "Cannot get contact list"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_CUSTOMER_LIST).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add contact Data"]);
        }
      });
    });
  });

  mock.onPut(url.UPDATE_CUSTOMER_LIST).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update contact Data"]);
        }
      });
    });
  });

  mock.onPatch(url.UPDATE_CUSTOMER_LIST).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update contact Data"]);
        }
      });
    });
  });

  mock.onDelete(url.DELETE_CUSTOMER_LIST).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          resolve([200, config.headers.event]);
        } else {
          reject([400, "Cannot delete event"]);
        }
      });
    });
  });

  // Overview
  mock.onGet(url.GET_CUSTOMER_OVER).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (followdata) {
          // Passing fake JSON data as response
          resolve([200, followdata]);
        } else {
          reject([400, "Cannot get contact list"]);
        }
      });
    });
  });

  // FileManager

  mock.onGet(url.GET_FILEMANAGER_LIST).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (filetabledata) {
          // Passing fake JSON data as response
          resolve([200, filetabledata]);
        } else {
          reject([400, "Cannot get contact list"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_FILEMANAGER_LIST).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add contact Data"]);
        }
      });
    });
  });

  mock.onPut(url.UPDATE_FILEMANAGER_LIST).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update contact Data"]);
        }
      });
    });
  });

  mock.onPatch(url.UPDATE_FILEMANAGER_LIST).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update contact Data"]);
        }
      });
    });
  });

  mock.onDelete(url.DELETE_FILEMANAGER_LIST).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          resolve([200, config.headers.event]);
        } else {
          reject([400, "Cannot delete event"]);
        }
      });
    });
  });

  // folder
  mock.onGet(url.GET_FOLDER).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (folderData) {
          // Passing fake JSON data as response
          resolve([200, folderData]);
        } else {
          reject([400, "Cannot get folder list"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_FOLDER).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add folder list"]);
        }
      });
    });
  });

  // Invoice table
  mock.onGet(url.GET_INVOICE_TABLE).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (invoicetable) {
          // Passing fake JSON data as response
          resolve([200, invoicetable]);
        } else {
          reject([400, "Cannot get contact list"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_INVOICE_TABLE).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add contact Data"]);
        }
      });
    });
  });

  mock.onPut(url.UPDATE_INVOICE_TABLE).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update contact Data"]);
        }
      });
    });
  });

  mock.onPatch(url.UPDATE_INVOICE_TABLE).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update contact Data"]);
        }
      });
    });
  });

  mock.onDelete(url.DELETE_INVOICE_TABLE).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          // Passing fake JSON data as response
          resolve([200, config.headers.invoicetableList]);
        } else {
          reject([400, "Cannot delete invoicetableList"]);
        }
      });
    });
  });

  // Notes
  mock.onGet(url.GET_NOTES).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (notedata) {
          // Passing fake JSON data as response
          resolve([200, notedata]);
        } else {
          reject([400, "Cannot get contact list"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_NOTES).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add contact Data"]);
        }
      });
    });
  });

  mock.onPut(url.UPDATE_NOTES).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update contact Data"]);
        }
      });
    });
  });

  mock.onPatch(url.UPDATE_NOTES).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update contact Data"]);
        }
      });
    });
  });

  mock.onDelete(url.DELETE_NOTES).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          resolve([200, config.headers.event]);
        } else {
          reject([400, "Cannot delete event"]);
        }
      });
    });
  });

  //todo
  mock.onGet(url.GET_TODO_LIST).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (todoList) {
          // Passing fake JSON data as response
          resolve([200, todoList]);
        } else {
          reject([400, "Cannot get ToDo List Data"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_TODO_LIST).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add ToDo Data"]);
        }
      });
    });
  });

  mock.onPut(url.UPDATE_TODO_LIST).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update ToDo Data"]);
        }
      });
    });
  });

  mock.onPatch(url.UPDATE_TODO_LIST).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot update ToDo Data"]);
        }
      });
    });
  });

  mock.onDelete(url.DELETE_TODO).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          resolve([200, config.headers.event]);
        } else {
          reject([400, "Cannot delete event"]);
        }
      });
    });
  });

  // todo Insights 
  mock.onGet(url.GET_INSIGHTS).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (insights) {
          // Passing fake JSON data as response
          resolve([200, insights]);
        } else {
          reject([400, "Cannot get ToDo Insights Data"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_INSIGHTS).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add ToDo Data"]);
        }
      });
    });
  });

  // todo project 
  mock.onGet(url.GET_PROJECT).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (project) {
          // Passing fake JSON data as response
          resolve([200, project]);
        } else {
          reject([400, "Cannot get ToDo project Data"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_PROJECT).reply((event: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (event && event.data) {
          // Passing fake JSON data as response
          resolve([200, event.data]);
        } else {
          reject([400, "Cannot add ToDo Data"]);
        }
      });
    });
  });
};


export default fakeBackend;
