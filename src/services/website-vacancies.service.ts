/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface WebsiteVacanciesInterface {
  is_active: boolean;
  order: number;
  position: {
    ru: string;
    ky: string;
    en: string;
  };
  requirements: {
    ru: string;
    ky: string;
    en: string;
  };
}

export async function createWebsiteVacancies(
  data: object,
): Promise<WebsiteVacanciesInterface> {
  return apiFetch(`website/admin/vacancies/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}
export async function updateWebsiteVacancies(
  data: object,
  id: string,
): Promise<WebsiteVacanciesInterface> {
  return apiFetch(`website/admin/vacancies/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function websiteVacanciesList(
  params?: object,
): Promise<RequestResponse<WebsiteVacanciesInterface>> {
  return apiFetch(
    `website/admin/vacancies/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function getWebsiteVacancies(
  id: string,
): Promise<WebsiteVacanciesInterface> {
  return apiFetch(`website/admin/vacancies/${id}/`);
}

export async function deleteWebsiteVacancies(id: string) {
  return apiFetch(`website/admin/vacancies/${id}/delete/`, {
    method: "delete",
    auth: { token: undefined },
  });
}
