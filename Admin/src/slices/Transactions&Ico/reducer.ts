import { createSlice } from "@reduxjs/toolkit";
import { getTransaction, getIco } from "./thunk";

export const initialState = {
    transactionList: [],
    icoList: [],
    loading: true
};

const TransactionandIcoSlice = createSlice({
    name: "transaction",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        //crypto transaction

        builder.addCase(getTransaction.fulfilled, (state: any, action: any) => {
            state.transactionList = action.payload;
            state.loading = true;
        });
        builder.addCase(getTransaction.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });

        // crypto Ico
        builder.addCase(getIco.fulfilled, (state: any, action: any) => {
            state.icoList = action.payload;
            state.loading = true;
        });
        builder.addCase(getIco.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });
    }
})

export default TransactionandIcoSlice.reducer