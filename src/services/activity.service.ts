/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface ActivityInterface {
  action: string;
  changes: string;
  user: {
    email: string;
    first_name: string;
    last_name: string;
  };
  object_repr: string;
  timestamp: string;
  content_type: string;
}

export async function activityLogsList(
  params?: object,
): Promise<RequestResponse<ActivityInterface>> {
  return apiFetch(`activity-logs/${params ? ObjectToQueryString(params) : ""}`);
}
