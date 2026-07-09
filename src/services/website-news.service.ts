/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface WebsiteNewsInterface {
  cover: string;
  description: {
    ru: string;
    ky: string;
    en: string;
  };
  is_active: true;
  link: string;
  order: number;
  published_at: string;
  source: string;
  title: {
    ru: string;
    ky: string;
    en: string;
  };
}

export async function createWebsiteNews(
  data: object,
): Promise<WebsiteNewsInterface> {
  return apiFetch(`website/admin/news/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}
export async function updateWebsiteNews(
  data: object,
  id: string,
): Promise<WebsiteNewsInterface> {
  return apiFetch(`website/admin/news/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function websiteNewsList(
  params?: object,
): Promise<RequestResponse<WebsiteNewsInterface>> {
  return apiFetch(
    `website/admin/news/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function getWebsiteNews(
  id: string,
): Promise<WebsiteNewsInterface> {
  return apiFetch(`website/admin/news/${id}/`);
}

export async function deleteWebsiteNews(id: string) {
  return apiFetch(`website/admin/news/${id}/delete/`, {
    method: "delete",
    auth: { token: undefined },
  });
}
