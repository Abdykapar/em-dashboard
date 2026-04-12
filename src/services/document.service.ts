import { RequestResponse } from "@/types";
import { apiFetch } from "./http";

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

export async function getList(): Promise<RequestResponse<DocumentInterface>> {
  return apiFetch("documents/");
}

export async function getDocument(id: string): Promise<DocumentInterface> {
  return apiFetch(`documents/${id}/`);
}

export async function downloadDocument(id: string): Promise<DocumentInterface> {
  return apiFetch(`documents/${id}/download/`);
}

export async function deleteDocument(id: string): Promise<DocumentInterface> {
  return apiFetch(`documents/${id}/delete/`, { method: "DELETE" });
}

export async function createDocument(
  data: FormData,
): Promise<DocumentInterface> {
  return apiFetch(`documents/create/`, {
    method: "POST",
    body: data,
  });
}
