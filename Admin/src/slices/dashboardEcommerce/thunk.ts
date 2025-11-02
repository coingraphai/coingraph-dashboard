import { createAsyncThunk } from "@reduxjs/toolkit";
//Include Both Helper File with needed methods
import {
    getTodayTrafficSourceData as getTodayTrafficSourceApi,
    getLastWeekTrafficSourceData as getLastWeekTrafficSourceApi,
    getLastMonthTrafficSourceData as getLastMonthTrafficSourceApi,
    getCurrentYearTrafficSourceData as getCurrentYearTrafficSourceApi,


    getTodayRealTimeData as getTodayRealTimeApi,
    getLastWeekRealTimeData as getLastWeekRealTimeApi,
    getLastMonthRealTimeData as getLastMonthRealTimeApi,
    getCurrentYearRealTimeData as getCurrentYearRealTimeApi,

} from "../../helpers/fakebackend_helper";

//Product Overview chart
export const getTrafficChart = createAsyncThunk("ecommerce/getTrafficChart", async (chartType: any) => {
    

    try {
        var response;
        if (chartType === "today") {
            response = getTodayTrafficSourceApi();
        } else if (chartType === "lastweek") {
            response = getLastWeekTrafficSourceApi();
        } else if (chartType === "lastmonth") {
            response = getLastMonthTrafficSourceApi();
        } else {
            response = getCurrentYearTrafficSourceApi();
        }
        return response;
    } catch (error) {
        return error;
    }
});


//Real Time Sales chart
export const getRealChart = createAsyncThunk("ecommerce/getRealTimeChart", async (chartType: any) => {
    

    try {
        var response;
        if (chartType === "today") {
            response = getTodayRealTimeApi();
        } else if (chartType === "lastweek") {
            response = getLastWeekRealTimeApi();
        } else if (chartType === "lastmonth") {
            response = getLastMonthRealTimeApi();
        } else {
            response = getCurrentYearRealTimeApi();
        }
        return response;
    } catch (error) {
        return error;
    }
});