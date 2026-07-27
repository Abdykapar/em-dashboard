/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiFetch } from "./http";

export interface WebSiteHomeInterface {
  contacts_phone_1: string;
  contacts_phone_2: string;
  contacts_text_1: {
    ru: string;
    ky: string;
    en: string;
  };
  contacts_text_2: {
    ru: string;
    ky: string;
    en: string;
  };
  contacts_title_1: {
    ru: string;
    ky: string;
    en: string;
  };
  contacts_title_2: {
    ru: string;
    ky: string;
    en: string;
  };
  main_description: {
    ru: string;
    ky: string;
    en: string;
  };
  main_image: string;
  main_text: {
    ru: string;
    ky: string;
    en: string;
  };
  map_points: [
    {
      lat: number;
      lng: number;
    }
  ];
  news_description: {
    ru: string;
    ky: string;
    en: string;
  };
  news_title: {
    ru: string;
    ky: string;
    en: string;
  };
  phones: [string];
  photos: string[];
  primary_button: string;
  secondary_button: string;
  socials: string;
  statistics: string;
}

export async function updateWebsiteHome(
  data: object,
): Promise<WebSiteHomeInterface> {
  return apiFetch(`website/admin/home/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function getWebsiteHome(): Promise<WebSiteHomeInterface> {
  return apiFetch(`website/admin/home/`);
}
