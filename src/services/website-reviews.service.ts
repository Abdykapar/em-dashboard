/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface WebsiteReviewsInterface {
  avatar: "3fa85f64-5717-4562-b3fc-2c963f66afa6";
  is_active: true;
  name: "string";
  order: 2147483647;
  text: {
    ru: "Текст";
    ky: "Текст";
    en: "Text";
  };
}

export async function createWebsiteReviews(
  data: object,
): Promise<WebsiteReviewsInterface> {
  return apiFetch(`website/admin/reviews/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}
export async function updateWebsiteReviews(
  data: object,
  id: string,
): Promise<WebsiteReviewsInterface> {
  return apiFetch(`website/admin/reviews/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function websiteReviewsList(
  params?: object,
): Promise<RequestResponse<WebsiteReviewsInterface>> {
  return apiFetch(
    `website/admin/reviews/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function getWebsiteReviews(
  id: string,
): Promise<WebsiteReviewsInterface> {
  return apiFetch(`website/admin/reviews/${id}/`);
}

export async function deleteWebsiteReviews(id: string) {
  return apiFetch(`website/admin/reviews/${id}/delete/`, {
    method: "delete",
    auth: { token: undefined },
  });
}
