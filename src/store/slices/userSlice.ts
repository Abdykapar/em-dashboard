'use client';

import { LoginUser } from '@/services/auth.service';
import { Module, ModuleInterface } from '@/services/role.service';
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  role: ModuleInterface | null;
  modules: Module[];
  currentUser: LoginUser | null;
}

const user = typeof window !== 'undefined' ? localStorage?.getItem('user') : null;

const initialState: UserState = {
  role: null,
  modules: [],
  currentUser: user ? JSON.parse(user) : null
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserRole(state, action: PayloadAction<ModuleInterface | null>) {
      state.role = action.payload;
    },
    setUserModules(state, action: PayloadAction<Module[]>) {
      state.modules = action.payload;
    },
    setCurrentUser(state, action: PayloadAction<LoginUser | null>) {
      state.currentUser = action.payload;
    }
  }
});

export const { setUserRole, setUserModules, setCurrentUser } = userSlice.actions;
export default userSlice.reducer;
