import { RequestResponse } from '@/types';
import { apiFetch } from './http';
import { Permission } from './permission.service';

export interface RoleInterface {
  id: string;
  name?: string;
  permissions: Permission[];
}

export async function getList(): Promise<RequestResponse<RoleInterface>> {
  return apiFetch('accounts/roles/');
}

export async function updateModules({ id, ...rest }: RoleInterface): Promise<RequestResponse<RoleInterface>> {
  return apiFetch(`accounts/roles/${id}/permissions/update`, {
    method: 'PATCH',
    body: JSON.stringify(rest),
    auth: { token: undefined }
  });
}
