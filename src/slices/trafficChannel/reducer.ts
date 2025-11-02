import { createSlice } from "@reduxjs/toolkit";
import { getTrafficChannel } from './thunk';


export const initialState: any = {
    trafficChannel: [],
    error: {}
};

const DashboardTrafficChannelSlice: any = createSlice({
    name: 'DashboardTrafficChannel',
    initialState,
    reducers: {},

    extraReducers: (builder: any) => {
        builder.addCase(getTrafficChannel.fulfilled, (state: any, action: any) => {
            state.trafficChannel = action.payload;
        });
        builder.addCase(getTrafficChannel.rejected, (state: any, action: any) => {
            state.error = action?.payload?.error || null;
        })
    }
});

export default DashboardTrafficChannelSlice.reducer;