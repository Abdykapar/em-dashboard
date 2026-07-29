/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface WebsiteBuildingCardItem {
  title: {
    ru: string;
    ky: string;
    en: string;
  };
  photo: string;
}

export interface WebsiteBuildingInterface {
  advantages: { icon: string }[];
  apartments_left: number;
  data_source: string;
  city: {
    ru: string;
    ky: string;
    en: string;
  };
  construction_reports: WebsiteBuildingCardItem[];
  description_info: {
    ru: string[];
    ky: string[];
    en: string[];
  };
  description_photos: string[];
  description_text: {
    ru: string;
    ky: string;
    en: string;
  };
  description_title: {
    ru: string;
    ky: string;
    en: string;
  };
  discount_percent: number;
  documents: WebsiteBuildingCardItem[];
  gallery: string[];
  handover: {
    ru: string;
    ky: string;
    en: string;
  };
  hero_buttons: string;
  hero_description: {
    ru: string;
    ky: string;
    en: string;
  };
  hero_image: string;
  hero_image_link: string;
  hero_text: {
    ru: string;
    ky: string;
    en: string;
  };
  is_active: true;
  location_link: string;
  master_plan: string;
  media_links: string[];
  name: {
    ru: string;
    ky: string;
    en: string;
  };
  nearby: WebsiteBuildingCardItem[];
  numbers: string;
  order: number;
  status: {
    ru: string;
    ky: string;
    en: string;
  };
}

export async function createWebsiteBuilding(
  data: object,
): Promise<WebsiteBuildingInterface> {
  return apiFetch(`website/admin/buildings/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}
export async function updateWebsiteBuilding(
  data: object,
  id: string,
): Promise<WebsiteBuildingInterface> {
  return apiFetch(`website/admin/buildings/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function websiteBuildingsList(
  params?: object,
): Promise<RequestResponse<WebsiteBuildingInterface>> {
  return apiFetch(
    `website/admin/buildings/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function getWebsiteBuilding(
  id: string,
): Promise<WebsiteBuildingInterface> {
  return apiFetch(`website/admin/buildings/${id}/`);
}

export async function deleteWebsiteBuilding(id: string) {
  return apiFetch(`website/admin/buildings/${id}/delete/`, {
    method: "delete",
    auth: { token: undefined },
  });
}
