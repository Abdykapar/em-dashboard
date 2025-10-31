import { RequestResponse } from '@/types';
import { apiFetch } from './http';
import { Permission } from './permission.service';

export interface RoleInterface {
  id: string;
  name?: string;
  permissions: Permission[];
}
export interface Module {
  id: string;
  name: string;
  code_name: string;
}
export interface ModuleInterface {
  id: string;
  name: string;
  modules: Module[];
}

export async function getList(): Promise<RequestResponse<RoleInterface>> {
  return apiFetch('accounts/roles/');
}

export async function getRoleModules(id: string): Promise<ModuleInterface> {
  return apiFetch(`accounts/roles/${id}/permissions/modules/`);
}

export async function updateModules({ id, ...rest }: RoleInterface): Promise<RequestResponse<RoleInterface>> {
  return apiFetch(`accounts/roles/${id}/permissions/update`, {
    method: 'PATCH',
    body: JSON.stringify(rest),
    auth: { token: undefined }
  });
}
