/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from '@/types';
import { apiFetch } from './http';
import { Permission } from './permission.service';

export interface RoleInterface {
  id: string;
  name?: string;
  permissions: Permission[];
}
export interface RoleBody {
  id: string;
  name?: string;
  permissions: string[];
}

interface ModulePermission {
  some: Permission[];
  full: Permission;
}

export interface UserModule {
  id: string;
  name: string;
  code_name: string;
  has_none_access: boolean;
  permissions: ModulePermission;
}
export interface Module {
  id: string;
  name: string;
  code_name: string;
}
export interface ModuleInterface {
  id: string;
  name: string;
  modules: UserModule[];
}

export async function getList(): Promise<RequestResponse<RoleInterface>> {
  return apiFetch('accounts/roles/');
}

export async function getRoleModules(id: string): Promise<ModuleInterface> {
  return apiFetch(`accounts/roles/${id}/permissions/modules/`);
}

export async function getRolePermissions(id: string): Promise<RoleInterface> {
  return apiFetch(`accounts/roles/${id}/permissions/`);
}

export async function updateModules({ id, ...rest }: RoleBody): Promise<RequestResponse<RoleInterface>> {
  return apiFetch(`accounts/roles/${id}/permissions/update`, {
    method: "PATCH",
    body: JSON.stringify(rest),
    auth: { token: undefined }
  });
}

export async function createRole(body: any): Promise<RequestResponse<RoleInterface>> {
  return apiFetch(`accounts/roles/create/`, {
    method: 'POST',
    body: JSON.stringify(body),
    auth: { token: undefined }
  });
}

export async function deleteRole(id: string): Promise<RequestResponse<RoleInterface>> {
  return apiFetch(`accounts/roles/${id}/`, {
    method: 'DELETE',
    auth: { token: undefined }
  });
}
