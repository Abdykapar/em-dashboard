import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface MetaDataResponse {
  address_line_1: string;
  address_line_2: string;
  city: string;
  name: string;
  privacy_policy: string;
  signature: {
    file: string;
    id: string;
  };
  socials: string;
  stamp: {
    file: string;
    id: string;
  };
  support_email: string;
  support_phone: string;
  terms_of_service: string;
  director_signature_name: string;
}

export async function createMetaData(data: object): Promise<MetaDataResponse> {
  return apiFetch(`common/platform/metadata/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function getMetaData(params?: object): Promise<MetaDataResponse> {
  return apiFetch(
    `common/platform/metadata/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function updateMetaData(data: object): Promise<MetaDataResponse> {
  return apiFetch(`common/platform/metadata/update/`, {
    method: "put",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}
