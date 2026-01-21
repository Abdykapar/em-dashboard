/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiFetch } from './http';

export interface Permission {
  id: string;
  name: string;
  codename: string;
  value: boolean;
}

export interface PermissionResponse {
  modules: PermissionInterface[];
  has_full_access: number;
}
export interface PermissionInterface {
  id: string;
  name: string;
  code_name: string;
  permissions: Permission[];
}

export async function getPermissions(): Promise<PermissionResponse> {
  return apiFetch<PermissionResponse>('accounts/permissions/');
}

export async function getSystemPermissions(): Promise<PermissionResponse> {
  return apiFetch<PermissionResponse>("accounts/system/permissions/");
}
