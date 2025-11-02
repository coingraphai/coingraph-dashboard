import { createSlice } from "@reduxjs/toolkit";
import { getDirectChat, getChannels, getMessages, addMessage, deleteMessage, getModal, addModal, deleteModal, addChannel, deleteChannel, getVideoChat, addVideoChat } from './thunk';

export const initialState: any = {
  chats: [],
  messages: [],
  channels: [],
  modallist: [],
  videoChat: [],
  error: {},
  loading: true
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getDirectChat.fulfilled, (state: any, action: any) => {
      state.chats = action.payload;
      state.loading = true;
    });
    builder.addCase(getDirectChat.rejected, (state: any, action: any) => {
      state.error = action.payload?.error || null;
    });

    builder.addCase(getChannels.fulfilled, (state: any, action: any) => {
      state.channels = action.payload;
      state.loading = true;
    });
    builder.addCase(getChannels.rejected, (state: any, action: any) => {
      state.error = action.payload?.error || null;
    });

    builder.addCase(addChannel.fulfilled, (state: any, action: any) => {
      state.channels.map((data: any) => data.usermessages.push(action.payload))
    });
    builder.addCase(addChannel.rejected, (state: any, action: any) => {
      state.error = action.payload.error || null;
    });
    builder.addCase(deleteChannel.fulfilled, (state: any, action: any) => {
      state.channels = (state.channels || []).map((data: any) => {
        const updatedUserMessages = data.usermessages.filter((channel: any) => channel.id !== action.payload)
        return { ...data, usermessages: updatedUserMessages }
      });
    });
    builder.addCase(deleteChannel.rejected, (state: any, action: any) => {
      state.error = action.payload.error || null;
    });
    builder.addCase(getMessages.fulfilled, (state: any, action: any) => {
      state.messages = action.payload;
      state.loading = true;
    });
    builder.addCase(getMessages.rejected, (state: any, action: any) => {
      state.error = action.payload?.error || null;
    });

    builder.addCase(addMessage.fulfilled, (state: any, action: any) => {
      state.messages.map((data: any) => data.usermessages.push(action.payload))
    });
    builder.addCase(addMessage.rejected, (state: any, action: any) => {
      state.error = action.payload.error || null;
    });

    builder.addCase(deleteMessage.fulfilled, (state: any, action: any) => {
      state.messages = (state.messages || []).map((data: any) => {
        const updatedUserMessages = data.usermessages.filter((message: any) => message.id !== action.payload)
        return { ...data, usermessages: updatedUserMessages }
      }
      );
    });
    builder.addCase(deleteMessage.rejected, (state: any, action: any) => {
      state.error = action.payload.error || null;
    });


    // video conference modal

    builder.addCase(getModal.fulfilled, (state: any, action: any) => {
      state.modallist = action.payload;
      state.loading = true;
    });
    builder.addCase(getModal.rejected, (state: any, action: any) => {
      state.error = action.payload?.error || null;
    });

    builder.addCase(addModal.fulfilled, (state: any, action: any) => {
      state.modallist.push(action.payload);
    });
    builder.addCase(addModal.rejected, (state: any, action: any) => {
      state.error = action.payload.error || null;
    });

    builder.addCase(deleteModal.fulfilled, (state: any, action: any) => {
      state.modallist = (state.modallist || []).filter((message: any) => message.id.toString() !== action.payload.toString());
    });
    builder.addCase(deleteModal.rejected, (state: any, action: any) => {
      state.error = action.payload.error || null;
    });

    //video chat
    builder.addCase(getVideoChat.fulfilled, (state: any, action: any) => {
      state.videoChat = action.payload;
      state.loading = true;
    });
    builder.addCase(getVideoChat.rejected, (state: any, action: any) => {
      state.error = action.payload?.error || null;
    });
    builder.addCase(addVideoChat.fulfilled, (state: any, action: any) => {
      state.videoChat.push(action.payload);
    });
    builder.addCase(addVideoChat.rejected, (state: any, action: any) => {
      state.error = action.payload.error || null;
    });
  },
});

export default chatSlice.reducer;