import { apiFetch } from "./http";

export interface RoleResponse {
  results: RoleInterface[];
  count: number;
  next: string;
  previous: string;
}
export interface RoleInterface {
  id: string;
  name: string;
  permissions: object[];
}

export async function getList(): Promise<RoleResponse> {
  return apiFetch<RoleResponse>("accounts/roles/");
}
