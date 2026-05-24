/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

interface Label {
  id: string;
  name: string;
}

export async function getLabels(params: any): Promise<RequestResponse<Label>> {
  return apiFetch(`common/labels/${params ? ObjectToQueryString(params) : ""}`);
}

export async function getLabel(id: string): Promise<Label> {
  return apiFetch(`common/labels/${id}/`);
}

export async function deleteLabel(id: string): Promise<Label> {
  return apiFetch(`common/labels/${id}/delete/`, { method: "DELETE" });
}

export async function createLabel(data: any): Promise<Label> {
  return apiFetch(`common/labels/create/`, {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function updateLabel(id: string, data: any): Promise<Label> {
  return apiFetch(`common/labels/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data)
  });
}
