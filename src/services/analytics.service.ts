import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

interface Month {
  month: number;
  income: number;
  expense: number;
  profit: number;
}

export interface AnalyticsInterface {
  data: {
    year: number;
    months: Month[];
  };
}

export async function analyticsBankStatistics(params?: object): Promise<AnalyticsInterface> {
  return apiFetch(`analytics/bank-statistics/${params ? ObjectToQueryString(params) : ""}`);
}
export async function analyticsCashStatistics(params?: object): Promise<AnalyticsInterface> {
  return apiFetch(`analytics/cash-statistics/${params ? ObjectToQueryString(params) : ""}`);
}

export async function analyticsBankDocuments(params?: object): Promise<AnalyticsInterface> {
  return apiFetch(`analytics/bank-documents/${params ? ObjectToQueryString(params) : ""}`);
}
export async function analyticsCashDocuments(params?: object): Promise<AnalyticsInterface> {
  return apiFetch(`analytics/cash-documents/${params ? ObjectToQueryString(params) : ""}`);
}
