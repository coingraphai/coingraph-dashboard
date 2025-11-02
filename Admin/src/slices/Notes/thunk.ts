import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
    getNotes as getNotesApi,
    addNotes as addNotesApi,
    updateNotes as updateNotesApi,
    deleteNotes as deleteNotesApi,
} from "../../helpers/fakebackend_helper";

// customer Notes

// get
export const getNotes = createAsyncThunk("notes/getNotes", async () => {
    try {
        const response = getNotesApi();
        return response;
    } catch (error) {
        return error;
    }
});

// Add
export const addNotes = createAsyncThunk("notes/addNotes", async (notes: any) => {
    try {
        const response = addNotesApi(notes);
        const data = await response;
        toast.success("Notes Added Successfully", { autoClose: 2000 });
        return data;
    } catch (error) {
        toast.error("Notes Added Failed", { autoClose: 2000 });
        return error;
    }
});

// edit
export const updateNotes = createAsyncThunk("notes/updateNotes", async (notes: any) => {
    try {
        const response = updateNotesApi(notes);
        const data = await response;
        toast.success("Notes Updated Successfully", { autoClose: 2000 });
        return data;
    } catch (error) {
        toast.error("Notes Updated Failed", { autoClose: 2000 });
        return error;
    }
});

// delete
export const deleteNotes = createAsyncThunk("notes/deleteNotes", async (id: any) => {
    try {
        const response = deleteNotesApi(id);
        toast.success("Customer Deleted Successfully", { autoClose: 2000 });
        return { id, ...response };
    } catch (error) {
        toast.error("Customer Deleted Failed", { autoClose: 2000 });
        return error;
    }
});