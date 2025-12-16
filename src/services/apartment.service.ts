import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface ApartmentInterface {
  id: string;
  number: string;
  price: number;
  room: number;
  floor: number;
  entrance: string;
  block: string;
  area: number;
  building: string;
  status: string;
  reserved_by: string;
}

export async function createApartment(
  data: object
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(`buildings/apartments/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function apartmentsList(
  params?: object
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(
    `buildings/apartments/${params ? ObjectToQueryString(params) : ""}`
  );
}
