/* eslint-disable @typescript-eslint/no-explicit-any */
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
  apartment_layout: any;
  reserved_by: {
    first_name: string;
    last_name: string;
  };
  photo: {
    id: string;
    file: string;
  } | null;
}

export interface ApartmentOption {
  apartment_layout: any;
  block: string;
  floor: number;
  id: string;
  number: string;
  room: number;
}
export interface ApartmentLayout {
  name: string;
  id: string;
  apartments: ApartmentOption[];
  images: {
    file: string;
    id: string;
  }[];
}

export async function createApartment(
  data: object,
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(`buildings/apartments/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function updateApartment(
  data: object,
  id: string,
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(`buildings/apartments/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function reserveApartment(
  data: object,
  id: string,
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(`buildings/apartments/${id}/reserve/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function cancelReservation(
  id: string,
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(`buildings/apartments/${id}/cancel-reservation/`, {
    method: "PATCH",
    auth: { token: undefined },
  });
}

export async function soldApartment(
  id: string,
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(`buildings/apartments/${id}/mark-as-sold/`, {
    method: "PATCH",
    auth: { token: undefined },
  });
}

export async function apartmentsList(
  params?: object,
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(
    `buildings/apartments/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function apartmentOptions(
  params?: object,
): Promise<RequestResponse<ApartmentOption[]>> {
  return apiFetch(
    `buildings/apartment-layouts/apartment-options/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function apartmentOptionsList(
  params?: object,
): Promise<RequestResponse<ApartmentLayout[]>> {
  return apiFetch(
    `buildings/apartment-layouts/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function apartmentSalesStats(params?: object): Promise<any> {
  return apiFetch(
    `buildings/apartments/sales-stats/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function createApartmentOptions(
  data: object,
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(`buildings/apartment-layouts/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function updateApartmentOptions(
  data: object,
  id: string,
): Promise<RequestResponse<ApartmentLayout>> {
  return apiFetch(`buildings/apartment-layouts/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function deleteApartment(
  id: string,
): Promise<RequestResponse<ApartmentInterface>> {
  return apiFetch(`buildings/apartments/${id}/delete/`, {
    method: "delete",
    auth: { token: undefined },
  });
}

export async function deleteApartmentLayout(id: string) {
  return apiFetch(`buildings/apartment-layouts/${id}/delete/`, {
    method: "delete",
    auth: { token: undefined },
  });
}
