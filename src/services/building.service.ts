import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface SourceInterface {
  id: string;
  name: string;
  description: string;
}

export async function dataSource(
  params: object
): Promise<RequestResponse<SourceInterface>> {
  return apiFetch(
    `accounts/data-source/${params ? ObjectToQueryString(params) : ""}`
  );
}
