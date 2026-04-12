/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface SalesFunnelsInterface {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  status: string;
  requested_by: string;
}

export async function createSalesFunnel(data: object): Promise<RequestResponse<SalesFunnelsInterface>> {
  return apiFetch(`sales-funnels/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function updateSalesFunnel(
  data: object,
  id: string
): Promise<RequestResponse<SalesFunnelsInterface>> {
  return apiFetch(`sales-funnels/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function createSalesFunnelComment(
  data: object,
  id: string
): Promise<RequestResponse<SalesFunnelsInterface>> {
  return apiFetch(`sales-funnels/${id}/comments/create/`, {
    method: "POST",
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function salesFunnelList(params?: object): Promise<RequestResponse<SalesFunnelsInterface>> {
  return apiFetch(`sales-funnels/${params ? ObjectToQueryString(params) : ""}`);
}

export async function salesFunnelCommentsList(
  id: string,
  params?: object
): Promise<RequestResponse<SalesFunnelsInterface>> {
  return apiFetch(`sales-funnels/${id}/comments/${params ? ObjectToQueryString(params) : ""}`);
}

export async function salesFunnelById(id: string): Promise<RequestResponse<SalesFunnelsInterface>> {
  return apiFetch(`sales-funnels/${id}/`);
}

export async function salesFunnelStatusCount(params?: object): Promise<any> {
  return apiFetch(`sales-funnels/status-count/${params ? ObjectToQueryString(params) : ""}`);
}
