import { createSlice } from "@reduxjs/toolkit";
import { getweeklyVisitorChart, getSalesFunnelChart, getAudienceSessionsbyCountry } from './thunk';


export const initialState: any = {
    visitorData: [],
    funnelData: [],
    audienceSessions: [],
    trafficChannel: [],
    error: {}
};

const DashboardAnalyticsSlice: any = createSlice({
    name: 'DashboardAnalytics',
    initialState,
    reducers: {},

    extraReducers: (builder: any) => {
        builder.addCase(getweeklyVisitorChart.fulfilled, (state: any, action: any) => {
            state.visitorData = action.payload;
        });

        builder.addCase(getweeklyVisitorChart.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });

        builder.addCase(getSalesFunnelChart.fulfilled, (state: any, action: any) => {
            state.funnelData = action.payload;
        });

        builder.addCase(getSalesFunnelChart.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });

        builder.addCase(getAudienceSessionsbyCountry.fulfilled, (state: any, action: any) => {
            state.audienceSessions = action.payload;
        });

        builder.addCase(getAudienceSessionsbyCountry.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });
    }
});

export default DashboardAnalyticsSlice.reducer;