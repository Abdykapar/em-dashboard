import {
  objectsPageListTabs,
  objectsPageTabs,
  usersPageMenu,
  usersPageTabs,
} from "@/utils/pages";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface UsersPage {
  menu: string;
  tab: string;
}
export interface ObjectsPage {
  listType: string;
  tab: string;
}

interface PagesState {
  usersPage: UsersPage;
  objectsPage: ObjectsPage;
}

const initialState = {
  usersPage: { menu: usersPageMenu[0].value, tab: usersPageTabs[0].value },
  objectsPage: {
    listType: objectsPageListTabs[0].value,
    tab: objectsPageTabs[0].value,
  },
} satisfies PagesState as PagesState;

const pagesSlice = createSlice({
  name: "pages",
  initialState,
  reducers: {
    setUsersPage(state, action: PayloadAction<UsersPage>) {
      state.usersPage = action.payload;
    },
    setObjectsPage(state, action: PayloadAction<ObjectsPage>) {
      state.objectsPage = action.payload;
    },
  },
});

export const { setUsersPage, setObjectsPage } = pagesSlice.actions;
export default pagesSlice.reducer;
