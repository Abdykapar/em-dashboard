/* eslint-disable @typescript-eslint/no-explicit-any */
import { apiFetch } from "./http";

export interface WebSiteAboutInterface {
  awards: string[];
  certificates: string[];
  description: {
    ru: string;
    ky: string;
    en: string;
  };
  documents: string;
  gallery: string;
  intro_photos: string;
  licenses: string[];
  main_text: {
    ru: string;
    ky: string;
    en: string;
  };
  management_description_1: {
    ru: string;
    ky: string;
    en: string;
  };
  management_description_2: {
    ru: string;
    ky: string;
    en: string;
  };
  management_photo_1: string;
  management_photo_2: string;
  management_title_1: {
    ru: string;
    ky: string;
    en: string;
  };
  management_title_2: {
    ru: string;
    ky: string;
    en: string;
  };
  media: string[];
  statistics: string;
  team_photos: string[];
  team_text: {
    ru: string;
    ky: string;
    en: string;
  };
}

export async function updateWebsiteAbout(data: object): Promise<WebSiteAboutInterface> {
  return apiFetch(`website/admin/about/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function getWebsiteAbout(): Promise<WebSiteAboutInterface> {
  return apiFetch(`website/admin/about/`);
}
