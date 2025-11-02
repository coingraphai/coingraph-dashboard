import { createSlice } from "@reduxjs/toolkit";
import { addFileManage, deleteFileManage, getFileManage, updateFileManage, getfolder, addfolder } from "./thunk";

export const initialState = {
    filemanagelist: [],
    folderList: [],
};

const FileManger = createSlice({
    name: "filelist",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        // get
        builder.addCase(getFileManage.fulfilled, (state: any, action: any) => {
            state.filemanagelist = action.payload;
        });
        builder.addCase(getFileManage.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });

        // add
        builder.addCase(addFileManage.fulfilled, (state: any, action: any) => {
            state.filemanagelist.unshift(action.payload);
        });
        builder.addCase(addFileManage.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // edit
        builder.addCase(updateFileManage.fulfilled, (state: any, action: any) => {
            state.filemanagelist = state.filemanagelist.map((filemanager: any) =>
                filemanager.id === action.payload.id
                    ? { ...filemanager, ...action.payload }
                    : filemanager
            )
        });
        builder.addCase(updateFileManage.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // delete
        builder.addCase(deleteFileManage.fulfilled, (state: any, action: any) => {
            state.filemanagelist = (state.filemanagelist || []).filter((filemanager: any) => filemanager.id !== action.payload.id);
        });
        builder.addCase(deleteFileManage.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // folder
        builder.addCase(getfolder.fulfilled, (state: any, action: any) => {
            state.folderList = action.payload;
        });
        builder.addCase(getfolder.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });
        builder.addCase(addfolder.fulfilled, (state: any, action: any) => {
            state.folderList.unshift(action.payload);
        });
        builder.addCase(addfolder.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });
    }
})

export default FileManger.reducer