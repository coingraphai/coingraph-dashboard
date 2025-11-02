import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
    getFileManage as getFileManageApi,
    addFileManage as addFileManageApi,
    updateFileManage as updateFileManageApi,
    deleteFileManage as deleteFileManageApi,
    getfolder as getfolderApi,
    addfolder as addfolderApi
} from "../../helpers/fakebackend_helper";



export const getFileManage = createAsyncThunk("filemanager/getFileManage", async () => {
    try {
        const response = getFileManageApi();
        return response;
    } catch (error) {
        return error;
    }
});

export const addFileManage = createAsyncThunk("filemanager/addFileManage", async (filemanager: any) => {
    try {
        const response = addFileManageApi(filemanager);
        const data = await response;
        toast.success("File Added Successfully", { autoClose: 2000 });
        return data;
    } catch (error) {
        toast.error("File Added Failed", { autoClose: 2000 });
        return error;
    }
});

export const updateFileManage = createAsyncThunk("filemanager/updateFileManage", async (filemanager: any) => {
    try {
        const response = updateFileManageApi(filemanager);
        const data = await response;
        toast.success("File Updated Successfully", { autoClose: 2000 });
        return data;
    } catch (error) {
        toast.error("File Updated Failed", { autoClose: 2000 });
        return error;
    }
});

export const deleteFileManage = createAsyncThunk("filemanager/deleteFileManage", async (id: any) => {
    try {
        const response = deleteFileManageApi(id);
        toast.success("File Deleted Successfully", { autoClose: 2000 });
        return { id, ...response };
    } catch (error) {
        toast.error("File Deleted Failed", { autoClose: 2000 });
        return error;
    }
});


// add folder

export const getfolder = createAsyncThunk("filemanager/getfolder", async () => {
    try {
        const response = getfolderApi();
        return response;
    } catch (error) {
        return error;
    }
});

export const addfolder = createAsyncThunk("filemanager/addfolder", async (folder: any) => {
    try {
        const response = addfolderApi(folder);
        const data = await response;
        toast.success("File Added Successfully", { autoClose: 2000 });
        return data;
    } catch (error) {
        toast.error("File Added Failed", { autoClose: 2000 });
        return error;
    }
});