import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    getTrafficChannelCurrent as getTrafficChannelCurrentApi,
    getTrafficChannelLast as getTrafficChannelLastApi
} from '../../helpers/fakebackend_helper'

// Traffic Channel
export const getTrafficChannel = createAsyncThunk("analytics/getTrafficChannel", async (chartType: any) => {
    try {
        var response;
        if(chartType === "CurrentYear"){
            response = getTrafficChannelCurrentApi()
        }else{
            response = getTrafficChannelLastApi()
        }
        return response;
    } catch (error) {
        return error;
    }
})