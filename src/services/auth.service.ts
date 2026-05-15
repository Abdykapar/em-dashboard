/* eslint-disable @typescript-eslint/no-explicit-any */
// write here auth services like login, logout, register, etc.
import { apiFetch } from "./http";
import { RoleInterface } from "./role.service";

export interface LoginResponse {
  token: string;
  refresh: string;
}
export interface LoginUser {
  email: string;
  first_name: string;
  last_name: string;
  is_owner: boolean;
  role: RoleInterface;
  is_administrator: boolean;
  phone: string;
  profile_picture: {
    id: string;
    file: string;
  } | null;
  id: string;
}

export interface CreateUser {
  email: string;
  first_name: string;
  last_name: string;
  role: boolean;
  phone: string;
}

export async function login(
  email: string,
  password: string,
): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("accounts/login/", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    auth: false,
  });
}

export async function logout(): Promise<void> {
  return apiFetch("accounts/logout", { method: "POST" });
}

export async function create(data: CreateUser): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("accounts/create/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function confirmPassword(data: {
  password: string;
  token: string;
}): Promise<void> {
  return apiFetch("accounts/password/confirm/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getCurrentUser(): Promise<LoginUser> {
  return apiFetch<LoginUser>("accounts/me/");
}
export async function updateUser(data: any, id: string): Promise<LoginUser> {
  return apiFetch<LoginUser>(`accounts/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function updateMe(data: Partial<LoginUser>): Promise<LoginUser> {
  return apiFetch<LoginUser>("accounts/me/", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function changePassword(
  oldPassword: string,
  newPassword: string,
): Promise<void> {
  return apiFetch("accounts/change-password", {
    method: "POST",
    body: JSON.stringify({ oldPassword, newPassword }),
  });
}

export async function reset(email: string): Promise<void> {
  return apiFetch("accounts/password/reset/", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function resendVerificationEmail(email: string): Promise<void> {
  return apiFetch("accounts/resend-verification", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function generateEmail(): Promise<any> {
  return apiFetch("accounts/generate-email/", {
    method: "POST",
  });
}

export async function generateUsername(): Promise<any> {
  return apiFetch("accounts/generate-username/", {
    method: "POST",
  });
}

export async function syncAll(body: any): Promise<any> {
  return apiFetch("accounts/integrations/sync-all/", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function getSync(id: string): Promise<any> {
  return apiFetch(`accounts/integrations/sync-all/${id}/`);
}
