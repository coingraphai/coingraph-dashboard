import { createSlice } from "@reduxjs/toolkit";
import { getInvoiceTabledata, deleteInvoiceTable, addInvoiceTabledata, updateInvoiceTabledata } from "./thunk";

export const initialState = {
    invoicetableList: [],
    loading: true
};

const TransactionandIcoSlice = createSlice({
    name: "Invoice",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        //Invoice table

        // get
        builder.addCase(getInvoiceTabledata.fulfilled, (state: any, action: any) => {
            state.invoicetableList = action.payload;
            state.loading= false
        });
        builder.addCase(getInvoiceTabledata.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });

        // add
        builder.addCase(addInvoiceTabledata.fulfilled, (state: any, action: any) => {
            state.invoicetableList.unshift(action.payload);
        });
        builder.addCase(addInvoiceTabledata.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // edit
        builder.addCase(updateInvoiceTabledata.fulfilled, (state: any, action: any) => {
            state.invoicetableList = state.invoicetableList.map((invoice: any) =>
                invoice.id === action.payload.id
                    ? { ...invoice, ...action.payload }
                    : invoice
            )
        });
        builder.addCase(updateInvoiceTabledata.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // delete
        builder.addCase(deleteInvoiceTable.fulfilled, (state: any, action: any) => {
            state.invoicetableList = (state.invoicetableList || []).filter((invoice: any) => invoice.id !== action.payload.id);
        });
        builder.addCase(deleteInvoiceTable.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

    }
})

export default TransactionandIcoSlice.reducer