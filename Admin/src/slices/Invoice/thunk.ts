import { createAsyncThunk } from "@reduxjs/toolkit";
import 'react-toastify/dist/ReactToastify.css';

import {
  getInvoiceTabledata as getInvoiceTabledataApi,
  deleteInvoiceTable as deleteInvoiceTableApi,
  addInvoiceTabledata as addInvoiceTabledataApi,
  updateInvoiceTabledata as updateInvoiceTabledataApi
} from "../../helpers/fakebackend_helper"
import { toast } from "react-toastify";

// transaction

export const getInvoiceTabledata = createAsyncThunk("invoice/getInvoiceTabledata", async () => {
  try {
    const response = getInvoiceTabledataApi();
    return response;
  } catch (error) {
    return error;
  }
});

export const addInvoiceTabledata = createAsyncThunk("invoice/addInvoiceTabledata", async (invoice: any) => {
  try {
      const response = addInvoiceTabledataApi(invoice);
      const data = await response;
      toast.success("Invoices Added Successfully", { autoClose: 2000 });
      return data;
  } catch (error) {
      toast.error("Invoices Added Failed", { autoClose: 2000 });
      return error;
  }
});

export const updateInvoiceTabledata = createAsyncThunk("invoice/updateInvoiceTabledata", async (invoice: any) => {
  try {
      const response = updateInvoiceTabledataApi(invoice);
      const data = await response;
      toast.success("Invoices Updated Successfully", { autoClose: 2000 });
      return data;
  } catch (error) {
      toast.error("Invoices Updated Failed", { autoClose: 2000 });
      return error;
  }
});

export const deleteInvoiceTable = createAsyncThunk("invoice/deleteInvoiceTable", async (id: any) => {
  try {
      const response = deleteInvoiceTableApi(id);
      toast.success("File Deleted Successfully", { autoClose: 2000 });
      return { id, ...response };
  } catch (error) {
      toast.error("File Deleted Failed", { autoClose: 2000 });
      return error;
  }
});

