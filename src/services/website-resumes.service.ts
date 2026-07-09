/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface WebsiteResumesInterface {
  comment: string;
  created: string;
  file: {
    file: string;
    file_name: string;
    id: string;
    location: "users";
    original_file_name: string;
    original_file_size: number;
  };
  full_name: string;
  id: string;
  phone: string;
  position: string;
  vacancy: string;
  vacancy_position: string;
}

export async function createWebsiteResumes(
  data: FormData,
): Promise<WebsiteResumesInterface> {
  return apiFetch(`website/resumes/`, {
    method: "post",
    body: data,
    auth: false,
  });
}

export async function websiteResumesList(
  params?: object,
): Promise<RequestResponse<WebsiteResumesInterface>> {
  return apiFetch(
    `website/admin/resumes/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function getWebsiteResumes(
  id: string,
): Promise<WebsiteResumesInterface> {
  return apiFetch(`website/admin/resumes/${id}/`);
}

export async function deleteWebsiteResumes(id: string) {
  return apiFetch(`website/admin/resumes/${id}/delete/`, {
    method: "delete",
    auth: { token: undefined },
  });
}
