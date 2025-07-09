import { usersPageMenu, usersPageTabs } from "@/utils/pages";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface UsersPage {
  menu: string;
  tab: string;
}

interface PagesState {
  usersPage: UsersPage;
}

const initialState = {
  usersPage: { menu: usersPageMenu[0].value, tab: usersPageTabs[0].value },
} satisfies PagesState as PagesState;

const pagesSlice = createSlice({
  name: "pages",
  initialState,
  reducers: {
    setUsersPage(state, action: PayloadAction<UsersPage>) {
      state.usersPage = action.payload;
    },
  },
});

export const { setUsersPage } = pagesSlice.actions;
export default pagesSlice.reducer;
