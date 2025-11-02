//  Dashboard Ecommerce
import { ecommerceWidgets, trafficSourceToday, trafficSourceLastWeek, trafficSourceLastMonth, trafficSourceCurrentYear, realTimeToday, realTimeLastWeek, realTimeLastMonth, realTimeCurrentYear } from "./widgets";

import { BestProduct, StockProductdata, Orderdata } from "./ecommereceData";

//  dashboard Analytics
import {
    weeklyVisitorCurrentYear, WeeklyVisitorLastYear,
    SalesFunnelThisYear, SalesFunnelLastYear,
    AudienceThisYear, AudienceThatYear,
    TrafficChannelthis, TrafficChannellast
} from "./analyticsData";

// dashboard crypto
import { CurrencyData } from './cryptoData'

// Pricing
import { Price1, Price2, Ourplan, Price3 } from './pricing'

// Timeline
import { TimelineEffect, HorizontalTimeline } from './timeline'

// profile
import { TransactionData, IntegrationData, ChangePassData } from './profileData'

// Apps

// Calendar 
import { calenderDefaultCategories, events, defaultevent } from "./calendar"

// chat
import { chatdata, channeldata, messages, video1, modaldata, memberdata, offcanvasdata, videoChat } from "./chat"

//card
import { CardData, Empcard, spinnerdata } from "./BootstarpUi1Data";

import { WidgetData, Transaction1Data, ActiveData, GainersData } from "./cryptoData"

// Crypto
import { marketData, newlist, markettabledata, minichat, tabledata } from "./marketplaceData";

import { widgetexchange, coinmarket, liveTradingData, livetwo } from "./exchange"
import { icodata } from "./ico"
import { transactiodata } from "./transaction"
import { listwidget, avatars, listviewdata, followdata, gallery } from "./customer";

// FileManager
import { sharreddata, recentfilewidget, filetabledata, cloudData, folderData, listData } from "./filemanager";

// invoice
import { listinvoicewidget, invoicetable } from "./invoice";

// notes
import { notedata } from "./notesData";

// todo
import { todoList, insights, project, todoimg } from "./todo";

// WidgetComponents
import { tilebox2, tilebox3, otherwidgetbrowser, customerfeedback, selling } from "./componentwidget";

export {
    calenderDefaultCategories, events, defaultevent,
    weeklyVisitorCurrentYear, WeeklyVisitorLastYear, SalesFunnelThisYear, SalesFunnelLastYear, AudienceThisYear, AudienceThatYear, TrafficChannelthis, TrafficChannellast,
    chatdata, channeldata, messages, video1, modaldata, memberdata, offcanvasdata, videoChat,
    marketData, newlist, markettabledata,
    WidgetData, Transaction1Data, ActiveData, GainersData, minichat,
    icodata, todoList, insights, project, todoimg,
    transactiodata, notedata,
    listwidget, avatars, listviewdata, followdata, gallery, tabledata,
    listinvoicewidget, invoicetable,
    sharreddata, recentfilewidget, filetabledata, cloudData, folderData, listData,
    widgetexchange, coinmarket, liveTradingData, livetwo,
    ecommerceWidgets, trafficSourceToday, trafficSourceLastWeek, trafficSourceLastMonth, trafficSourceCurrentYear, realTimeToday,
    realTimeLastWeek, realTimeLastMonth, realTimeCurrentYear, BestProduct, StockProductdata, Orderdata,
    CurrencyData, tilebox2, tilebox3, otherwidgetbrowser, customerfeedback, selling,
    Price1, Price2, Ourplan, Price3, TimelineEffect, HorizontalTimeline, CardData, Empcard, spinnerdata,
    TransactionData, IntegrationData, ChangePassData
}


