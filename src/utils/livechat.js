import { createSlice } from "@reduxjs/toolkit";

const livechat = createSlice({
  name: "chat",
  initialState: {
    liveChats: [],
  },
  reducers: {
    // [ 1, 2, 3, 4, 5 , 6]
    addMessage: (state, action) => {
      if (state.liveChats.length > 15) {
        state.liveChats.splice(0, 1);
      }
      state.liveChats.push(action.payload);
    },
  },
});

export const { addMessage } = livechat.actions;
export default livechat.reducer;
