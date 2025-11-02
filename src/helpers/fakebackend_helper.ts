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

// Crypto Marketplace
export const getCrypto = () => api.get(url.GET_CRYPTO, null);
export const addNewCrypto = (data: any) => api.create(url.ADD_NEW_CRYPTO, data);
export const updateCrypto = (data: any) => api.update(url.UPDATE_CRYPTO, data);
export const deleteCrypto = (data: any) => api.delete(url.DELETE_CRYPTO, { headers: { data } });

// Dashboard Ecommerce
// Real Time Chart
export const getTodayRealTimeData = () => api.get(url.GET_TODAYREALTIME_DATA, null);
export const getLastWeekRealTimeData = () => api.get(url.GET_LASTWEEKREALTIME_DATA, null);
export const getLastMonthRealTimeData = () => api.get(url.GET_LASTMONTHREALTIME_DATA, null);
export const getCurrentYearRealTimeData = () => api.get(url.GET_CURRENTYEARREALTIME_DATA, null);

// Traffic Source Chart
export const getTodayTrafficData = () => api.get(url.GET_TODAYTRAFFIC_DATA, null);
export const getLastWeekTrafficData = () => api.get(url.GET_LASTWEEKTRAFFIC_DATA, null);
export const getLastMonthTrafficData = () => api.get(url.GET_LASTMONTHTRAFFIC_DATA, null);
export const getCurrentYearTrafficData = () => api.get(url.GET_CURRENTYEARTRAFFIC_DATA, null);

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
