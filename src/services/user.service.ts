/* eslint-disable @typescript-eslint/no-explicit-any */
// write here auth services like login, logout, register, etc.
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { RoleInterface } from "./role.service";
import { ObjectToQueryString } from "@/utils/helpers";

export interface UserInterface {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  role: RoleInterface;
  status: string;
  salary: number;
  username: string;
  profile_picture: {
    id: string;
    file: string;
  } | null;
}

interface CInterface {
  full_name: string;
  phone_numbers: [string];
  manager: string;
  square_meters: number;
  monthly_payment: number;
  total_amount: number;
  paid_amount: number;
  completion_date: string;
  payment_schedules: any[];
  payment_status: string;
  overdue_status_count: number;
  payment_frequency: string;
  email: string;
  id: string;
}

export interface ClientWithUser extends CInterface {
  user: UserInterface;
}

export interface ClientInterface extends CInterface {
  user: string;
}

export async function usersList(
  params?: object,
): Promise<RequestResponse<UserInterface>> {
  return apiFetch(`accounts/${params ? ObjectToQueryString(params) : ""}`);
}

export async function clientList(
  params: object,
): Promise<RequestResponse<ClientInterface>> {
  return apiFetch(
    `accounts/clients/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function getClient(id: string): Promise<ClientWithUser> {
  return apiFetch(`accounts/clients/${id}/`);
}

export async function accountStatus(): Promise<any> {
  return apiFetch(`accounts/status-counts/`);
}

export async function getUser(id: string): Promise<UserInterface> {
  return apiFetch(`accounts/${id}/`);
}

export async function paymentSchedule(): Promise<UserInterface> {
  return apiFetch(`accounts/payment-schedule/`);
}
