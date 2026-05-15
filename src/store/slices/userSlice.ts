/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { LoginUser } from "@/services/auth.service";
import { ModuleInterface, UserModule } from "@/services/role.service";
import { createSelector, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "..";
import { PERMISSIONS } from "@/utils/contstants";

interface SidebarSettings {
  isAdminMode: boolean;
}

interface UserState {
  role: ModuleInterface | null;
  modules: UserModule[];
  allModules: UserModule[];
  currentUser: LoginUser | null;
  sidebarSettings: SidebarSettings | null;
  syncData: any;
}

const user =
  typeof window !== "undefined" ? localStorage?.getItem("user") : null;

const initialState: UserState = {
  role: null,
  modules: [],
  allModules: [],
  currentUser: user ? JSON.parse(user) : null,
  sidebarSettings: null,
  syncData: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserRole(state, action: PayloadAction<ModuleInterface | null>) {
      state.role = action.payload;
    },
    setUserModules(state, action: PayloadAction<UserModule[]>) {
      state.modules = action.payload;
    },
    setAllModules(state, action: PayloadAction<UserModule[]>) {
      state.allModules = action.payload;
    },
    setCurrentUser(state, action: PayloadAction<LoginUser | null>) {
      state.currentUser = action.payload;
    },
    setSidebarSettings(state, action: PayloadAction<SidebarSettings | null>) {
      state.sidebarSettings = action.payload;
    },
    setSyncData(state, action: PayloadAction<any>) {
      state.syncData = action.payload;
    },
  },
});

export const selectUserModules = (state: RootState) => state.user.modules;
export const userState = (state: RootState) => state.user.currentUser;
export const selectSyncData = (state: RootState) => state.user.syncData;

export const selectSelectedModules = createSelector(
  [selectUserModules],
  (modules): UserModule[] => {
    if (!Array.isArray(modules)) return [];
    return modules.filter((module) => {
      const some = Array.isArray(module.permissions?.some)
        ? module.permissions.some
        : [];
      const allPermissions = [module.permissions?.full, ...some];
      return allPermissions.some((permission) => Boolean(permission?.value));
    });
  },
);

export const isManager = createSelector(
  [selectUserModules],
  (modules): boolean => {
    const manageApplication = modules.find(
      (m) => m.code_name === PERMISSIONS.STAFF_REQUESTS,
    );
    const manageAccess = manageApplication?.permissions.some.find(
      (p) => p.codename === "manage_staff_requests",
    );
    const accountantAccess = manageApplication?.permissions.full.value;

    return !!(manageAccess && manageAccess.value && !accountantAccess);
  },
);

export const isProrab = createSelector(
  [selectUserModules],
  (modules): boolean => {
    const manageApplication = modules.find(
      (m) => m.code_name === PERMISSIONS.STAFF_REQUESTS,
    );
    const prorabAccess = manageApplication?.permissions.some.find(
      (p) => p.codename === "awaiting_approval_staff_requests",
    );

    return !!(prorabAccess && prorabAccess.value);
  },
);

export const isAccountant = createSelector(
  [selectUserModules],
  (modules): boolean => {
    const manageApplication = modules.find(
      (m) => m.code_name === PERMISSIONS.STAFF_REQUESTS,
    );

    return !!manageApplication?.permissions.full?.value;
  },
);

export const isOwner = createSelector([userState], (user): boolean => {
  return !!user?.is_owner;
});

export const {
  setUserRole,
  setUserModules,
  setAllModules,
  setCurrentUser,
  setSidebarSettings,
  setSyncData,
} = userSlice.actions;
export default userSlice.reducer;
