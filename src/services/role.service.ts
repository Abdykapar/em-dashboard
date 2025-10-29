import { apiFetch } from "./http";
import { Permission } from "./permission.service";

export interface RoleResponse {
  results: RoleInterface[];
  count: number;
  next: string;
  previous: string;
}
export interface RoleInterface {
  id: string;
  name?: string;
  permissions: Permission[];
}

export async function getList(): Promise<RoleResponse> {
  return apiFetch<RoleResponse>("accounts/roles/");
}

export async function updateModules({
  id,
  ...rest
}: RoleInterface): Promise<RoleResponse> {
  return apiFetch<RoleResponse>(`accounts/roles/${id}/permissions/update`, {
    method: "PATCH",
    body: JSON.stringify(rest),
    auth: { token: undefined },
  });
}
