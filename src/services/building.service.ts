/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface SourceInterface {
  id: string;
  name: string;
  description: string;
  photo?: {
    file: string;
    id: string;
  };
  images: {
    file: string;
    id: string;
  }[];
}

export interface BuildingInterface {
  id: string;
  name: string;
  data_source: string;
  floor_count: number;
  photo: {
    file: string;
    id: string;
  };
}

export async function dataSource(params: object): Promise<RequestResponse<SourceInterface>> {
  return apiFetch(`accounts/data-source/${params ? ObjectToQueryString(params) : ""}`);
}

export async function dataSourceId(id: string): Promise<SourceInterface> {
  return apiFetch(`accounts/data-source/${id}/`);
}

export async function dataSourceUpdate(body: any, id: string): Promise<SourceInterface> {
  return apiFetch(`accounts/data-source/${id}/update/`, {
    method: "put",
    body: JSON.stringify(body),
    auth: { token: undefined }
  });
}

export async function createBuilding(data: object): Promise<RequestResponse<BuildingInterface>> {
  return apiFetch(`buildings/buildings/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function buildingsList(params?: object): Promise<RequestResponse<BuildingInterface>> {
  return apiFetch(`buildings/buildings/${params ? ObjectToQueryString(params) : ""}`);
}
