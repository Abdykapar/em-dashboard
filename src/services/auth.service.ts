// write here auth services like login, logout, register, etc.
import { apiFetch } from './http';

export interface LoginResponse {
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export async function login(
  email: string,
  password: string
): Promise<LoginResponse> {
  return apiFetch<LoginResponse>('accounts/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function logout(): Promise<void> {
  return apiFetch('/auth/logout', { method: 'POST' });
}

export async function register(
  email: string,
  password: string,
  name: string
): Promise<LoginResponse> {
  return apiFetch<LoginResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
}

export async function resetPassword(email: string): Promise<void> {
  return apiFetch('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export async function getCurrentUser(): Promise<LoginResponse['user']> {
  return apiFetch<LoginResponse['user']>('/auth/me');
}
export async function updateUser(
  data: Partial<LoginResponse['user']>
): Promise<LoginResponse['user']> {
  return apiFetch<LoginResponse['user']>('/auth/update', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function changePassword(
  oldPassword: string,
  newPassword: string
): Promise<void> {
  return apiFetch('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ oldPassword, newPassword }),
  });
}

export async function verifyEmail(token: string): Promise<void> {
  return apiFetch('/auth/verify-email', {
    method: 'POST',
    body: JSON.stringify({ token }),
  });
}

export async function resendVerificationEmail(email: string): Promise<void> {
  return apiFetch('/auth/resend-verification', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}
