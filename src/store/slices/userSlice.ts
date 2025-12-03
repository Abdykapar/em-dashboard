/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { LoginUser } from '@/services/auth.service';
import { ModuleInterface, UserModule } from '@/services/role.service';
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '..';

interface UserState {
  role: ModuleInterface | null;
  modules: UserModule[];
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
    setUserModules(state, action: PayloadAction<UserModule[]>) {
      state.modules = action.payload;
    },
    setCurrentUser(state, action: PayloadAction<LoginUser | null>) {
      state.currentUser = action.payload;
    }
  }
});

export const selectSelectedModules = (state: RootState): UserModule[] =>
  state.user.modules.filter((module) => {
    // guard permissions shape in case some is undefined
    const some = Array.isArray(module.permissions.some) ? module.permissions.some : [];
    const allPermissions = [module.permissions.full, ...some];
    return allPermissions.some((permission) => Boolean(permission?.value));
  });

export const { setUserRole, setUserModules, setCurrentUser } = userSlice.actions;
export default userSlice.reducer;
