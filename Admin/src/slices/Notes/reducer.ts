import { createSlice } from "@reduxjs/toolkit";
import { deleteNotes, getNotes, addNotes, updateNotes } from "./thunk";

export const initialState = {
    notelist: [],
    loading: true
};

const NoteSlice = createSlice({
    name: "notes",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        // customer - notes

        // get
        builder.addCase(getNotes.fulfilled, (state: any, action: any) => {
            state.notelist = action.payload;
            state.loading =true;
        });
        builder.addCase(getNotes.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });

        // add
        builder.addCase(addNotes.fulfilled, (state: any, action: any) => {
            state.notelist.unshift(action.payload);
        });
        builder.addCase(addNotes.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // edit
        builder.addCase(updateNotes.fulfilled, (state: any, action: any) => {
            state.notelist = state.notelist.map((notes: any) =>
                notes.id === action.payload.id
                    ? { ...notes, ...action.payload }
                    : notes
            )
        });
        builder.addCase(updateNotes.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // delete
        builder.addCase(deleteNotes.fulfilled, (state: any, action: any) => {
            state.notelist = (state.notelist || []).filter((notes: any) => notes.id !== action.payload.id);
        });
        builder.addCase(deleteNotes.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });
    }
})

export default NoteSlice.reducer