import { combineReducers } from "redux";

// Front
import LayoutReducer from "./layouts/reducer";

//authantication
import LoginReducer from "./login/reducer";
import AccountReducer from "./register/reducer";
import ForgetPasswordReducer from './forgetpwd/reducer';
import ProfileReducer from "./profile/reducer";

// Crypto
import CryptoReducer from "./MarketPlace/reducer";

// Dashboard Analytics
import DashboardAnalyticsReducer from "./dashboardAnalytics/reducer";

// Traffic Channel
import TrafficChannelReducer from "./trafficChannel/reducer";

// Dashboard Ecommerce
import DashboardEcommerceReducer from "./dashboardEcommerce/reducer";


const rootReducer = combineReducers({
    Layout: LayoutReducer,
    Login: LoginReducer,
    Account: AccountReducer,
    ForgetPassword: ForgetPasswordReducer,
    Profile: ProfileReducer,
    Crypto: CryptoReducer,
    DashboardAnalytics: DashboardAnalyticsReducer,
    DahsboardTrafficChannel: TrafficChannelReducer,
    DashboardEcommerce: DashboardEcommerceReducer,
})


export default rootReducer