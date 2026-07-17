/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { API_URL, apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

interface Label {
  id: string;
  name: string;
}

export interface DocumentInterface {
  id: string;
  file: string;
  original_file_name: string;
  file_name: string;
  file_type: string;
  file_size: number;
  original_file_size: number;
  labels: Label[];
  object_id: string;
  description: string;
}

export async function getList(params: object): Promise<RequestResponse<DocumentInterface>> {
  return apiFetch(`documents/${params ? ObjectToQueryString(params) : ""}`);
}

export async function getDocument(id: string): Promise<DocumentInterface> {
  return apiFetch(`documents/${id}/`);
}

export async function downloadDocument(id: string): Promise<any> {
  const auth = localStorage?.getItem("auth");
  const token = auth ? JSON.parse(auth).token : "";
  return fetch(`${API_URL}documents/${id}/download/`, {
    method: "GET",
    credentials: "include",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export async function deleteDocument(id: string): Promise<DocumentInterface> {
  return apiFetch(`documents/${id}/delete/`, { method: "DELETE" });
}

export async function createDocument(data: FormData): Promise<DocumentInterface> {
  return apiFetch(`documents/create/`, {
    method: "POST",
    body: data
  });
}

export async function updateDocument(data: object, id: string): Promise<RequestResponse<DocumentInterface>> {
  return apiFetch(`documents/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}
