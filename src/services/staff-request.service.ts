import { RequestResponse } from '@/types';
import { apiFetch } from './http';
import { ObjectToQueryString } from '@/utils/helpers';

export interface StaffInterface {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  status: string;
  requested_by: string;
}

export async function createStaffRequest(data: object): Promise<RequestResponse<StaffInterface>> {
  return apiFetch(`staff-requests/create/`, {
    method: 'post',
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function updateStaffRequest(data: object, id: string): Promise<RequestResponse<StaffInterface>> {
  return apiFetch(`staff-requests/${id}/update/`, {
    method: 'PATCH',
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function archiveStaffRequest(id: string): Promise<RequestResponse<StaffInterface>> {
  return apiFetch(`staff-requests/${id}/archive/`, {
    method: "POST",
    auth: { token: undefined }
  });
}

export async function awaitingStaffRequest(id: string): Promise<RequestResponse<StaffInterface>> {
  return apiFetch(`staff-requests/${id}/awaiting-approve/`, {
    method: "POST",
    auth: { token: undefined }
  });
}

export async function staffRequestList(params?: object): Promise<RequestResponse<StaffInterface>> {
  return apiFetch(`staff-requests/${params ? ObjectToQueryString(params) : ''}`);
}

export async function getStaffRequest(id: string, params?: object): Promise<RequestResponse<StaffInterface>> {
  return apiFetch(`staff-requests/${id}/${params ? ObjectToQueryString(params) : ''}`);
}

export async function deleteStaffRequest(id: string): Promise<RequestResponse<StaffInterface>> {
  return apiFetch(`staff-requests/${id}/delete/`, {
    method: 'delete',
    auth: { token: undefined }
  });
}
