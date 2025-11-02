import { Navigate } from "react-router-dom";

// Dashboard

import Ecommerce from "pages/Dashboard/Ecommerce/Index";
import Analytics from "pages/Dashboard/Analytics/Index";
import Crypto from "pages/Dashboard/Crypto/Index";

//components
import UiAccordions from "pages/Components/BaseUi/UiAccordions";
import UiAlerts from "pages/Components/BaseUi/UiAlerts";
import UiBadges from "pages/Components/BaseUi/UiBadges";
import UiButtons from "pages/Components/BaseUi/UiButtons";
import UiCards from "pages/Components/BaseUi/UiCards";
import UiCarouse from "pages/Components/BaseUi/UiCarousel";
import UiColors from "pages/Components/BaseUi/UiColors";
import UiDropdowns from "pages/Components/BaseUi/UiDropdowns";
import UiEmbedVideo from "pages/Components/BaseUi/UiEmbedVideo";
import UiGeneral from "pages/Components/BaseUi/UiGeneral";
import UiOffcanvas from "pages/Components/BaseUi/UiOffcanvas";
import UiGrid from "pages/Components/BaseUi/UiGrid";
import UiImages from "pages/Components/BaseUi/UiImages";
import UiLinks from "pages/Components/BaseUi/UiLinks";
import UiLists from "pages/Components/BaseUi/UiLists";
import UiMedia from "pages/Components/BaseUi/UiMedia";
import UiModals from "pages/Components/BaseUi/UiModals";
import UiNotifications from "pages/Components/BaseUi/UiNotifications";
import UiPlaceholders from "pages/Components/BaseUi/UIPlaceholders";
import UiProgress from "pages/Components/BaseUi/UiProgress";
import UiScrollSpy from "pages/Components/BaseUi/UiScrollSpy";
import UiTabs from "pages/Components/BaseUi/UITabs";
import UiTypography from "pages/Components/BaseUi/UiTypography";
import UiUtilities from "pages/Components/BaseUi/Uiutilities";

// Apps
import CalendarApp from "pages/Apps/Calendar";
import VideoConference from "pages/Apps/Chat/VideoConference";
import Singlechat from "pages/Apps/Chat/SingleChat";
import MarketPlace from "pages/Apps/Crypto/MarketPlace";
import Exchange from "pages/Apps/Crypto/Exchange";
import Icopage from "pages/Apps/Crypto/ICO";
import Transaction from "pages/Apps/Crypto/Transactions";
import Listview from "pages/Apps/Customers/Listview";
import OverviewCustomer from "pages/Apps/Customers/Overview";

import Signin from "pages/AuthAndPages/AuthanticationInner/Signin";
import Signup from "pages/AuthAndPages/AuthanticationInner/Signup";
import ResetPassword from "pages/AuthAndPages/AuthanticationInner/ResetPassword";
import CreatePassword from "pages/AuthAndPages/AuthanticationInner/CreatePassword";
import LockScreen from "pages/AuthAndPages/AuthanticationInner/LockScreen";
import AuthLogout from "pages/AuthAndPages/AuthanticationInner/Logout";
import SuccessMessage from "pages/AuthAndPages/AuthanticationInner/SuccessMessage";
import TwoStepVerification from "pages/AuthAndPages/AuthanticationInner/TwoStepVerification";
import Error404 from "pages/AuthAndPages/Error/Error404";
import Error500 from "pages/AuthAndPages/Error/Error500";
import Error503 from "pages/AuthAndPages/Error/Error503";
import OfflinePage from "pages/AuthAndPages/Error/OfflinePage";
import Starter from "pages/AuthAndPages/Pages/Starter";
import TermsAndConditions from "pages/AuthAndPages/Pages/TermsAndConditions";
import PrivacyPolicy from "pages/AuthAndPages/Pages/PrivacyPolicy";
import ComingSoon from "pages/AuthAndPages/Pages/ComingSoon";
import Maintenance from "pages/AuthAndPages/Pages/Maintenance";
import Pricing from "pages/AuthAndPages/Pages/Pricing/Index";
import FAQ from "pages/AuthAndPages/Pages/FAQ";
import Timeline from "pages/AuthAndPages/Pages/Timeline/Index";
import Profile from "pages/AuthAndPages/Pages/Profile/Index";
import BasicTables from "pages/Components/Table/BasicTable/Index";
import ReactTable from "pages/Components/Table/ReactTable/Index";
import AreaChart from "pages/Components/ApexChart/Area/Index";
import BarChart from "pages/Components/ApexChart/Bar/Index";
import BoxPlot from "pages/Components/ApexChart/Boxplot/Index";
import BubbleChart from "pages/Components/ApexChart/Bubble/Index";
import Candlestick from "pages/Components/ApexChart/CandleStick/Index";
import CreateInvoice from "pages/Apps/Invoices/CreateInvoice";
import Coinoverview from "pages/Apps/Crypto/CoinOverview";
import FileManager from "pages/Apps/FileManager";
import Invoicelist from "pages/Apps/Invoices/InvoiceList";
import ColumnChart from "pages/Components/ApexChart/Column/Index";
import HeatMap from "pages/Components/ApexChart/Heatmap/Index";
import Linechart from "pages/Components/ApexChart/LineChart/Index";
import MixedChart from "pages/Components/ApexChart/Mixed/Index";
import PieChart from "pages/Components/ApexChart/Pie/Index";
import PolarChart from "pages/Components/ApexChart/PolarArea/Index";
import RadarChart from "pages/Components/ApexChart/Radar/Index";
import RadialbarChart from "pages/Components/ApexChart/Radialbar/Index";
import RangeAreaChart from "pages/Components/ApexChart/RangeArea/Index";
import ScatterChart from "pages/Components/ApexChart/Scatter/Index";
import TimelineChart from "pages/Components/ApexChart/Timeline/Index";
import TreemapChart from "pages/Components/ApexChart/Treemap/Index";
import Bootstrap from "pages/Components/icons/bootstrap";
import Phosphor from "pages/Components/icons/phosphor";
import RemixIcons from "pages/Components/icons/remix";
import BoxIcons from "pages/Components/icons/boxicons";
import GoogleMaps from "pages/Components/Maps/GoogleMap";

import BasicElements from "pages/Components/Forms/BasicElements/Index";
import FormSelects from "pages/Components/Forms/FormSelect/Index";
import CheckBoxAndRadios from "pages/Components/Forms/CheckboxAndRadios/Index";

import Highlight from "pages/Components/AdvanceUI/Highlight";

import Ratings from "pages/Components/AdvanceUI/Ratings";

import Notes from "pages/Apps/Notes";
import TodoIndex from "pages/Apps/ToDo";
import InvoiceOverview from "pages/Apps/Invoices/InvoiceOverview";

import FlatPickr from "pages/Components/Forms/Picker/Index";
import InputMasks from "pages/Components/Forms/InputMasks/Index";
import FormAdvanced from "pages/Components/Forms/FormAdvanced/Index";
import RangeSliders from "pages/Components/Forms/RangeSlider/Index";
import Validations from "pages/Components/Forms/Validation/Index";
import Wizard from "pages/Components/Forms/Wizard/Index";
import Editors from "pages/Components/Forms/Editor/Editors";
import FileUpload from "pages/Components/Forms/FileUpload/Index";
import FileLayout from "pages/Components/Forms/FormLayout/Index";
import Login from "pages/Authantication/Login";


import CropperImage from "pages/Components/AdvanceUI/CropImages";
import Scrollbar from "pages/Components/AdvanceUI/ScrollBar";
import SwiperSlide from "pages/Components/AdvanceUI/Swiper";
import WidgetComponent from "pages/Components/Widget";
import Logout from "pages/Authantication/Logout";
import ForgotPassword from "pages/Authantication/ForgotPassword";
import Register from "pages/Authantication/Register";
import UserProfile from "pages/Authantication/UserProfile";


interface RouteObject {
  path: string;
  component: any;
  exact?: boolean;
}

const authProtectedRoutes: Array<RouteObject> = [
  // Dashboard
  { path: "/index", component: <Ecommerce /> },
  { path: "/dashboard", component: <Ecommerce /> },
  { path: "/dashboard-analytics", component: <Analytics /> },
  { path: "/dashboard-crypto", component: <Crypto /> },

  // Pages

  { path: "/pages-starter", component: <Starter /> },
  { path: "/pages-term-conditions", component: <TermsAndConditions /> },
  { path: "/pages-privacy-policy", component: <PrivacyPolicy /> },
  { path: "/pages-pricing", component: <Pricing /> },
  { path: "/pages-faqs", component: <FAQ /> },
  { path: "/pages-timeline", component: <Timeline /> },
  { path: "/pages-profile", component: <Profile /> },

  //components
  { path: "/ui-accordions", component: <UiAccordions /> },
  { path: "/ui-alerts", component: <UiAlerts /> },
  { path: "/ui-badges", component: <UiBadges /> },
  { path: "/ui-buttons", component: <UiButtons /> },
  { path: "/ui-cards", component: <UiCards /> },
  { path: "/ui-carousel", component: <UiCarouse /> },
  { path: "/ui-colors", component: <UiColors /> },
  { path: "/ui-dropdowns", component: <UiDropdowns /> },
  { path: "/ui-embed-video", component: <UiEmbedVideo /> },
  { path: "/ui-general", component: <UiGeneral /> },
  { path: "/ui-offcanvas", component: <UiOffcanvas /> },
  { path: "/ui-grid", component: <UiGrid /> },
  { path: "/ui-images", component: <UiImages /> },
  { path: "/ui-links", component: <UiLinks /> },
  { path: "/ui-lists", component: <UiLists /> },
  { path: "/ui-media", component: <UiMedia /> },
  { path: "/ui-modals", component: <UiModals /> },
  { path: "/ui-notifications", component: <UiNotifications /> },
  { path: "/ui-placeholders", component: <UiPlaceholders /> },
  { path: "/ui-progress", component: <UiProgress /> },
  { path: "/ui-scrollspy", component: <UiScrollSpy /> },
  { path: "/ui-tabs", component: <UiTabs /> },
  { path: "/ui-typography", component: <UiTypography /> },
  { path: "/ui-utilities", component: <UiUtilities /> },

  // Widget
  { path: "/widgets", component: <WidgetComponent /> },

  //Advance UI
  { path: "/advance-ui-crop-images", component: <CropperImage /> },
  { path: "/advance-ui-highlight", component: <Highlight /> },
  { path: "/advance-ui-ratings", component: <Ratings /> },
  { path: "/advance-ui-scrollbar", component: <Scrollbar /> },
  { path: "/advance-ui-swiper", component: <SwiperSlide /> },

  // table
  { path: "/tables-basic", component: <BasicTables /> },
  { path: "/tables-react", component: <ReactTable /> },

  // apex charts
  { path: "/charts-apex-area", component: <AreaChart /> },
  { path: "/charts-apex-bar", component: <BarChart /> },
  { path: "/charts-apex-boxplot", component: <BoxPlot /> },
  { path: "/charts-apex-bubble", component: <BubbleChart /> },
  { path: "/charts-apex-candlestick", component: <Candlestick /> },

  { path: "/charts-apex-column", component: <ColumnChart /> },
  { path: "/charts-apex-heatmap", component: <HeatMap /> },
  { path: "/charts-apex-line", component: <Linechart /> },
  { path: "/charts-apex-mixed", component: <MixedChart /> },
  { path: "/charts-apex-pie", component: <PieChart /> },
  { path: "/charts-apex-polar", component: <PolarChart /> },
  { path: "/charts-apex-radar", component: <RadarChart /> },
  { path: "/charts-apex-radialbar", component: <RadialbarChart /> },
  { path: "/charts-apex-range-area", component: <RangeAreaChart /> },
  { path: "/charts-apex-scatter", component: <ScatterChart /> },
  { path: "/charts-apex-timeline", component: <TimelineChart /> },
  { path: "/charts-apex-treemap", component: <TreemapChart /> },

  //  icons

  { path: "/icons-bootstrap", component: <Bootstrap /> },
  { path: "/icons-boxicons", component: <BoxIcons /> },
  { path: "/icons-phosphor", component: <Phosphor /> },
  { path: "/icons-remix", component: <RemixIcons /> },

  //  map
  { path: "/maps-google", component: <GoogleMaps /> },


  // forms


  { path: "/forms-elements", component: <BasicElements /> },
  { path: "/forms-select", component: <FormSelects /> },
  { path: "/forms-checkboxs-radios", component: <CheckBoxAndRadios /> },
  { path: "/forms-pickers", component: <FlatPickr /> },
  { path: "/forms-masks", component: <InputMasks /> },
  { path: "/forms-advanced", component: <FormAdvanced /> },
  { path: "/forms-range-sliders", component: <RangeSliders /> },
  { path: "/forms-validation", component: <Validations /> },
  { path: "/forms-wizard", component: <Wizard /> },
  { path: "/forms-editors", component: <Editors /> },
  { path: "/forms-file-uploads", component: <FileUpload /> },
  { path: "/forms-layouts", component: <FileLayout /> },

  // Apps

  // calendar
  { path: "/apps-calendar", component: <CalendarApp /> },

  // chat
  { path: "/apps-chat", component: <Singlechat /> },
  { path: "/apps-chat-video-conference", component: <VideoConference /> },

  // Crypto
  { path: "/apps-crypto-marketplace", component: <MarketPlace /> },
  { path: "/apps-crypto-exchange", component: <Exchange /> },
  { path: "/apps-crypto-ico", component: <Icopage /> },
  { path: "/apps-crypto-transactions", component: <Transaction /> },
  { path: "/apps-crypto-coin-overview", component: <Coinoverview /> },

  // Customers
  { path: "/apps-customers-list", component: <Listview /> },
  { path: "/apps-customers-overview", component: <OverviewCustomer /> },

  // FileManager
  { path: "/apps-file-manager", component: <FileManager /> },

  // Invoice
  { path: "/apps-invoices-list", component: <Invoicelist /> },
  { path: "/apps-invoices-create", component: <CreateInvoice /> },
  { path: "/apps-invoices-overview/:id?", component: <InvoiceOverview /> },
  { path: "/apps-invoices-overview", component: <InvoiceOverview /> },


  //  Profile
  { path: "user-profile", component: <UserProfile /> },

  // Notes
  { path: "/apps-notes", component: <Notes /> },

  // Todo
  { path: "/apps-to-do", component: <TodoIndex /> },

  { path: "/", exact: true, component: <Navigate to="/dashboard" /> },
  { path: "*", component: <Navigate to="/dashboard" /> },

];

const publicRoutes: Array<RouteObject> = [

  // Authanticatio inner page
  { path: "/login", component: <Login /> },
  { path: "/logout", component: <Logout /> },
  { path: "/forgot-password", component: <ForgotPassword /> },
  { path: "/register", component: <Register /> },

  { path: "/auth-signin", component: <Signin /> },
  { path: "/auth-signup", component: <Signup /> },
  { path: "/auth-pass-reset", component: <ResetPassword /> },
  { path: "/auth-pass-change", component: <CreatePassword /> },
  { path: "/auth-lockscreen", component: <LockScreen /> },
  { path: "/auth-logout", component: <AuthLogout /> },
  { path: "/auth-success-msg", component: <SuccessMessage /> },
  { path: "/auth-twostep", component: <TwoStepVerification /> },

  // Error
  { path: "/auth-404", component: <Error404 /> },
  { path: "/auth-500", component: <Error500 /> },
  { path: "/auth-503", component: <Error503 /> },
  { path: "/auth-offline", component: <OfflinePage /> },

  { path: "/pages-coming-soon", component: <ComingSoon /> },
  { path: "/pages-maintenance", component: <Maintenance /> },

];

export { authProtectedRoutes, publicRoutes }