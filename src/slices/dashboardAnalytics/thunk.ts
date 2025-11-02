import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    getCurrentYearVisitor as getCurrentYearVisitorApi,
    getLastYearVisitor as getLastYearVisitorApi,
    getThisYearFunnel as getThisYearFunnelApi,
    getLastYearFunnel as getLastYearFunnelApi,
    getAudienceSessionsThis as getAudienceSessionsThisApi,
    getAudienceSessionsLast as getAudienceSessionsLastApi,
} from '../../helpers/fakebackend_helper'

//Real Time Sales chart
export const getweeklyVisitorChart = createAsyncThunk("analytics/getWeeklyVisitorChart", async (chartType: any) => {
    try {
        var response;
        if (chartType === "currentYear") {
            response = getCurrentYearVisitorApi();
        } else {
            response = getLastYearVisitorApi();
        }
        return response;
    } catch (error) {
        return error;
    }
});


//sales funnel chart
export const getSalesFunnelChart = createAsyncThunk("analytics/getSalesFunnelChart", async (chartType: any) => {
    try {
        var response;
        if (chartType === "thisYear") {
            response = getThisYearFunnelApi();
        } else {
            response = getLastYearFunnelApi();
        }
        return response;
    } catch (error) {
        return error;
    }
});

// Audience Sessions by Country
export const getAudienceSessionsbyCountry = createAsyncThunk("analytics/getAudienceSessionsbyCountry", async (chartType: any) => {
    try {
        var response;
        if (chartType === "Current") {
            response = getAudienceSessionsThisApi();
        } else {
            response = getAudienceSessionsLastApi();
        }
        return response;
    } catch (error) {
        return error;
    }
});




