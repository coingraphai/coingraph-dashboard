import { createSlice } from "@reduxjs/toolkit";

import {
    getToDoList,
    addToDo,
    updateToDo,
    deleteToDo,
    getTodoInsights,
    getTodoProjects,
    addToDoInsights,
    addToDoProjects
} from './thunk';

export const initialState = {
    todoList: [],
    todoInsights: [],
    todoProject: [],
    loading: true,
    errors: {}
};

const TodoSlice = createSlice({
    name: "Todo",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder.addCase(getToDoList.fulfilled, (state: any, action: any) => {
            state.todoList = action.payload;
            state.loading = true;
        });
        builder.addCase(getToDoList.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });
        builder.addCase(addToDo.fulfilled, (state: any, action: any) => {
            state.todoList.unshift(action.payload);
        });
        builder.addCase(addToDo.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });
        builder.addCase(updateToDo.fulfilled, (state: any, action: any) => {
            state.todoList = state.todoList.map((todo: any) =>
                todo.id === action.payload.id
                    ? { ...todo, ...action.payload }
                    : todo
                    )
        });
        builder.addCase(updateToDo.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });
        builder.addCase(deleteToDo.fulfilled, (state: any, action: any) => {
            state.todoList = (state.todoList || []).filter((todo: any) => todo.id !== action.payload.id);
        });
        builder.addCase(deleteToDo.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });

        // Insights
        builder.addCase(getTodoInsights.fulfilled, (state: any, action: any) => {
            state.todoInsights = action.payload;
            state.loading = true;
        });
        builder.addCase(getTodoInsights.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });
        builder.addCase(addToDoInsights.fulfilled, (state: any, action: any) => {
            state.todoInsights.push(action.payload);
        });
        builder.addCase(addToDoInsights.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });
        // project
        builder.addCase(getTodoProjects.fulfilled, (state: any, action: any) => {
            state.todoProject = action.payload;
            state.loading = true;
        });
        builder.addCase(getTodoProjects.rejected, (state: any, action: any) => {
            state.error = action.payload?.error || null;
        });
        builder.addCase(addToDoProjects.fulfilled, (state: any, action: any) => {
            state.todoProject.push(action.payload);
        });
        builder.addCase(addToDoProjects.rejected, (state: any, action: any) => {
            state.error = action.payload.error || null;
        });
    }
});

export default TodoSlice.reducer;


