import { apiFetch } from "./http";

export interface PermissionResponse {
  modules: PermissionInterface[];
  has_full_access: number;
}
export interface PermissionInterface {
  id: string;
  name: string;
  permissions: object[];
}

export async function getPermissions(): Promise<PermissionResponse> {
  return apiFetch<PermissionResponse>("accounts/permissions/");
}
