import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {
  getCrypto as getCryptoApi,
  addNewCrypto as addNewCryptoApi,
  updateCrypto as updateCryptoApi,
  deleteCrypto as deleteCryptoApi
} from "../../helpers/fakebackend_helper"

//order
export const getCrypto = createAsyncThunk("crypto/getCrypto", async () => {
  try {
    const response = getCryptoApi();
    return response;
  } catch (error) {
    return error;
  }
});

export const addNewCrypto = createAsyncThunk("crypto/addNewCrypto", async (order: any) => {
  try {
    const response = addNewCryptoApi(order);
    const data = await response;
    toast.success("Added Order Successfully", { autoClose: 2000 });
    return data;
  } catch (error) {
    toast.error("Added Order Failed", { autoClose: 2000 });
    return error;
  }
});

export const updateCrypto: any = createAsyncThunk("realestate/updateCrypto", async (updateorder: any) => {
  try {
    const response = updateCryptoApi(updateorder);
    const data = await response;
    toast.success("Updated Order Successfully", { autoClose: 2000 });
    return data;
  } catch (error) {
    toast.error("Updated Order Failed", { autoClose: 2000 });
    return error;
  }
});

export const deleteCrypto = createAsyncThunk("realestate/deleteCrypto", async (deleteorder: any) => {
  try {
    const response = deleteCryptoApi(deleteorder);
    toast.success("Order Deleted Successfully", { autoClose: 2000 });
    return response;
  } catch (error) {
    toast.error("Order Deleted Failed", { autoClose: 2000 });
    return error;
  }
})
