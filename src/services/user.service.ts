// write here auth services like login, logout, register, etc.
import { RequestResponse } from '@/types';
import { apiFetch } from './http';
import { RoleInterface } from './role.service';

export interface UserInterface {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  role: RoleInterface;
  status: string;
}

export async function usersList(): Promise<RequestResponse<UserInterface>> {
  return apiFetch('accounts/');
}

export async function getUser(id: string): Promise<UserInterface> {
  return apiFetch(`accounts/${id}/`);
}
