import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
    getListview as getListviewApi,
    addListview as addListviewApi,
    updateListview as updateListviewApi,
    deleteListview as deleteListviewApi,
    getOverview as getOverviewApi
} from "../../helpers/fakebackend_helper";

// customer Listview

export const getListview = createAsyncThunk("listview/getListview", async () => {
    try {
        const response = getListviewApi();
        return response;
    } catch (error) {
        return error;
    }
});

export const addListview = createAsyncThunk("listview/addListview", async (listview: any) => {
    try {
        const response = addListviewApi(listview);
        const data = await response;
        toast.success("Customer Added Successfully", { autoClose: 2000 });
        return data;
    } catch (error) {
        toast.error("Customer Added Failed", { autoClose: 2000 });
        return error;
    }
});

export const updateListview = createAsyncThunk("listview/updateListview", async (listview: any) => {
    try {
        const response = updateListviewApi(listview);
        const data = await response;
        toast.success("Customer Updated Successfully", { autoClose: 2000 });
        return data;
    } catch (error) {
        toast.error("Customer Updated Failed", { autoClose: 2000 });
        return error;
    }
});

export const deleteListview = createAsyncThunk("listview/deleteListview", async (id: any) => {
    try {
        const response = deleteListviewApi(id);
        toast.success("Customer Deleted Successfully", { autoClose: 2000 });
        return { id, ...response };
    } catch (error) {
        toast.error("Customer Deleted Failed", { autoClose: 2000 });
        return error;
    }
});

//  customer Overview
export const getOverview = createAsyncThunk("listview/getOverview", async () => {
    try {
        const response = getOverviewApi();
        return response;
    } catch (error) {
        return error;
    }
});