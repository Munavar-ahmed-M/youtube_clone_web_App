import { createSlice } from "@reduxjs/toolkit";

const menuSlice = createSlice({
  name: "menu",
  initialState: {
    toogleMenu: true,
  },
  reducers: {
    toogleMenu: (state) => {
      state.toogleMenu = !state.toogleMenu;
    },
    closeMenu: (state) => {
      state.toogleMenu = false;
    },
  },
});
export const { toogleMenu, closeMenu } = menuSlice.actions;
export default menuSlice.reducer;
