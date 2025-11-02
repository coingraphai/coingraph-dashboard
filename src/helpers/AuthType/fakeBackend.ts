import axios from "axios";
import MockAdapter from "axios-mock-adapter";

import * as url from "../url_helper"

import accessToken from "../jwt-token-access/accessToken";
import { markettabledata } from "Common/data/marketplaceData";
import { 
  weeklyVisitorCurrentYear, 
  WeeklyVisitorLastYear, 
  SalesFunnelThisYear, 
  SalesFunnelLastYear, 
  AudienceThisYear, 
  AudienceThatYear, 
  TrafficChannelthis, 
  TrafficChannellast 
} from "Common/data/analyticsData";
import {
  realTimeToday,
  realTimeLastWeek,
  realTimeLastMonth,
  realTimeCurrentYear,
  trafficSourceToday,
  trafficSourceLastWeek,
  trafficSourceLastMonth,
  trafficSourceCurrentYear
} from "Common/data/widgets";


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

  // Crypto Marketplace
  mock.onGet(url.GET_CRYPTO).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (markettabledata) {
          // Passing fake JSON data as response
          resolve([200, markettabledata]);
        } else {
          reject([400, "Cannot get crypto data"]);
        }
      });
    });
  });

  mock.onPost(url.ADD_NEW_CRYPTO).reply((crypto: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (crypto && crypto.data) {
          // Passing fake JSON data as response
          resolve([200, crypto.data]);
        } else {
          reject([400, "Cannot add crypto"]);
        }
      });
    });
  });

  mock.onPatch(url.UPDATE_CRYPTO).reply((crypto: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (crypto && crypto.data) {
          // Passing fake JSON data as response
          resolve([200, crypto.data]);
        } else {
          reject([400, "Cannot update crypto"]);
        }
      });
    });
  });

  mock.onDelete(url.DELETE_CRYPTO).reply((config: any) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (config && config.headers) {
          // Passing fake JSON data as response
          resolve([200, config.headers.data]);
        } else {
          reject([400, "Cannot delete crypto"]);
        }
      });
    });
  });

  // Analytics - Weekly Visitors
  mock.onGet(url.GET_CURRENTYEARVISITOR_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (weeklyVisitorCurrentYear) {
          resolve([200, weeklyVisitorCurrentYear]);
        } else {
          reject([400, "Cannot get weekly visitor data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_LASTTYEARVISITOR_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (WeeklyVisitorLastYear) {
          resolve([200, WeeklyVisitorLastYear]);
        } else {
          reject([400, "Cannot get weekly visitor data"]);
        }
      });
    });
  });

  // Analytics - Sales Funnel
  mock.onGet(url.GET_THISYEARSALESFUNNEL_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (SalesFunnelThisYear) {
          resolve([200, SalesFunnelThisYear]);
        } else {
          reject([400, "Cannot get sales funnel data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_LASTYEARSALESFUNNEL_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (SalesFunnelLastYear) {
          resolve([200, SalesFunnelLastYear]);
        } else {
          reject([400, "Cannot get sales funnel data"]);
        }
      });
    });
  });

  // Analytics - Audience Sessions by Country
  mock.onGet(url.GET_SESSIONS_THIS).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (AudienceThisYear) {
          resolve([200, AudienceThisYear]);
        } else {
          reject([400, "Cannot get sessions data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_SESSIONS_LAST).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (AudienceThatYear) {
          resolve([200, AudienceThatYear]);
        } else {
          reject([400, "Cannot get sessions data"]);
        }
      });
    });
  });

  // Analytics - Traffic Channel
  mock.onGet(url.GET_TRAFFIC_CHANNEL_CURRENT).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (TrafficChannelthis) {
          resolve([200, TrafficChannelthis]);
        } else {
          reject([400, "Cannot get traffic channel data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_TRAFFIC_CHANNEL__LAST).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (TrafficChannellast) {
          resolve([200, TrafficChannellast]);
        } else {
          reject([400, "Cannot get traffic channel data"]);
        }
      });
    });
  });

  // Ecommerce - Real Time Sales
  mock.onGet(url.GET_TODAYREALTIME_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (realTimeToday) {
          resolve([200, realTimeToday]);
        } else {
          reject([400, "Cannot get real time data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_LASTWEEKREALTIME_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (realTimeLastWeek) {
          resolve([200, realTimeLastWeek]);
        } else {
          reject([400, "Cannot get real time data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_LASTMONTHREALTIME_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (realTimeLastMonth) {
          resolve([200, realTimeLastMonth]);
        } else {
          reject([400, "Cannot get real time data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_CURRENTYEARREALTIME_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (realTimeCurrentYear) {
          resolve([200, realTimeCurrentYear]);
        } else {
          reject([400, "Cannot get real time data"]);
        }
      });
    });
  });

  // Ecommerce - Traffic Source
  mock.onGet(url.GET_TODAYTRAFFIC_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (trafficSourceToday) {
          resolve([200, trafficSourceToday]);
        } else {
          reject([400, "Cannot get traffic source data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_LASTWEEKTRAFFIC_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (trafficSourceLastWeek) {
          resolve([200, trafficSourceLastWeek]);
        } else {
          reject([400, "Cannot get traffic source data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_LASTMONTHTRAFFIC_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (trafficSourceLastMonth) {
          resolve([200, trafficSourceLastMonth]);
        } else {
          reject([400, "Cannot get traffic source data"]);
        }
      });
    });
  });

  mock.onGet(url.GET_CURRENTYEARTRAFFIC_DATA).reply(() => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (trafficSourceCurrentYear) {
          resolve([200, trafficSourceCurrentYear]);
        } else {
          reject([400, "Cannot get traffic source data"]);
        }
      });
    });
  });

 
};


export default fakeBackend;
