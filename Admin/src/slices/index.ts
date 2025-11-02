import { combineReducers } from "redux";

// Front
import LayoutReducer from "./layouts/reducer";
import DahsboardReducer from "./dashboardEcommerce/reducer";
import AnalyticsReducer from "./dashboardAnalytics/reducer";
import TrafficChannelReducer from "./trafficChannel/reducer";

// Calendar
import CalendarReducer from "./Calendar/reducer";

// Chat
import chatReducer from "./Chat/reducer"

// Crypto
import cryptoReducer from "./MarketPlace/reducer"
import transactionReducer from "./Transactions&Ico/reducer"

// Customer
import customerReducer from "./Customer/reducer"

// Invoice
import invoiceReducer from './Invoice/reducer'

// Notes
import notesReducer from './Notes/reducer'

//todo
import TodoReducer from "./todo/reducer";

// FileManager
import FileReducer from "./FileManager/reducer"

//authantication
import LoginReducer from "./login/reducer";
import AccountReducer from "./register/reducer";
import ForgetPasswordReducer from './forgetpwd/reducer';
import ProfileReducer from "./profile/reducer";


const rootReducer = combineReducers({
    Layout: LayoutReducer,
    Calendar: CalendarReducer,
    Chat: chatReducer,
    Crypto: cryptoReducer,
    Transaction: transactionReducer,
    Listview: customerReducer,
    Invoice: invoiceReducer,
    Note: notesReducer,
    Todo: TodoReducer,
    FileManager: FileReducer,
    Dahsboard: DahsboardReducer,
    DashboardAnalytics: AnalyticsReducer,
    DahsboardTrafficChannel: TrafficChannelReducer,
    Login: LoginReducer,
    Account: AccountReducer,
    ForgetPassword: ForgetPasswordReducer,
    Profile: ProfileReducer,
})


export default rootReducer