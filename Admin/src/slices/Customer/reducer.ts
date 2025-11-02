import { createSlice } from "@reduxjs/toolkit";
import { addListview, deleteListview, getListview, getOverview, updateListview } from "./thunk";

export const initialState = {
    listviewList: [],
    overviewList: [],
    loading: true
};

const CustomerSlice = createSlice({
    name: "listview",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        // customer - listview

        // get
        builder.addCase(getListview.fulfilled, (state: any, action: any) => {
            state.listviewList = action.payload;
            state.loading = true;
        });
        builder.addCase(getListview.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });

        // add
        builder.addCase(addListview.fulfilled, (state: any, action: any) => {
            state.listviewList.unshift(action.payload);
        });
        builder.addCase(addListview.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // edit
        builder.addCase(updateListview.fulfilled, (state: any, action: any) => {
            state.listviewList = state.listviewList.map((listview: any) =>
                listview.id === action.payload.id
                    ? { ...listview, ...action.payload }
                    : listview
            )
        });
        builder.addCase(updateListview.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // delete
        builder.addCase(deleteListview.fulfilled, (state: any, action: any) => {
            state.listviewList = (state.listviewList || []).filter((listview: any) => listview.id !== action.payload.id);
        });
        builder.addCase(deleteListview.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });


        // customer Overview

        // get
        builder.addCase(getOverview.fulfilled, (state: any, action: any) => {
            state.overviewList = action.payload;
            state.loading = true;
        });
        builder.addCase(getOverview.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });
    }
})

export default CustomerSlice.reducer