import { createAsyncThunk } from "@reduxjs/toolkit";
import 'react-toastify/dist/ReactToastify.css';

import {
  getTransaction as getTransactionApi,
  getIco as getIcoApi,
} from "../../helpers/fakebackend_helper"

// transaction

export const getTransaction = createAsyncThunk("crypto/getTransaction", async () => {
  try {
    const response = getTransactionApi();
    return response;
  } catch (error) {
    return error;
  }
});

// Ico

export const getIco = createAsyncThunk("crypto/getIco", async () => {
  try {
    const response = getIcoApi();
    return response;
  } catch (error) {
    return error;
  }
});