import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {},
  reducers: {
    saveSuggestion: (state, action) => {
      state = Object.assign(state, action.payload);
    },
  },
});

export const { saveSuggestion } = searchSlice.actions;
export default searchSlice.reducer;
