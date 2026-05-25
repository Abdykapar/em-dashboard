/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

interface PaperInterface {
  id: string;
  name: string;
  category: string;
  description: string;
  file: string;
}
interface PaperCategoryInterface {
  id: string;
  name: string;
}

export async function getPapers(params: any): Promise<RequestResponse<PaperInterface>> {
  return apiFetch(`papers/${params ? ObjectToQueryString(params) : ""}`);
}

export async function getPaper(id: string): Promise<PaperInterface> {
  return apiFetch(`papers/${id}/`);
}

export async function deletePaper(id: string): Promise<PaperInterface> {
  return apiFetch(`papers/${id}/delete/`, { method: "DELETE" });
}

export async function createPaper(data: any): Promise<PaperInterface> {
  return apiFetch(`papers/create/`, {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function updatePaper(id: string, data: any): Promise<PaperInterface> {
  return apiFetch(`papers/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data)
  });
}

export async function getPaperCategories(params: any): Promise<RequestResponse<PaperCategoryInterface>> {
  return apiFetch(`papers/categories/${params ? ObjectToQueryString(params) : ""}`);
}

export async function getPaperCategory(id: string): Promise<PaperCategoryInterface> {
  return apiFetch(`papers/categories/${id}/`);
}

export async function deletePaperCategory(id: string): Promise<PaperCategoryInterface> {
  return apiFetch(`papers/categories/${id}/delete/`, { method: "DELETE" });
}

export async function createPaperCategory(data: any): Promise<PaperCategoryInterface> {
  return apiFetch(`papers/categories/create/`, {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function updatePaperCategory(id: string, data: any): Promise<PaperCategoryInterface> {
  return apiFetch(`papers/categories/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data)
  });
}
