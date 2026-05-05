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

interface Document {
  balance: number;
  comment: string;
  counterparty: string;
  date: string;
  expense: number;
  income: number;
  number: string;
  type: string;
  typePay: string;
}

export interface AnalyticsDocumentsInterface {
  data: {
    documents: Document[];
  };
}

export interface AnalyticsBankCashInterface {
  data: {
    organization: string;
    cash_total: number;
    bank_total: number;
    total: number;
  }[];
}

export interface AnalyticsApartmentSalesInterface {
  year: number;
  total_apartments: number;
  total_sold: number;
  monthly_sales: [
    {
      month: number;
      count: number;
    },
  ];
}

export async function analyticsBankStatistics(
  params?: object,
): Promise<AnalyticsInterface[]> {
  return apiFetch(
    `analytics/bank-statistics/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function analyticsBankStatisticsTotal(
  params?: object,
): Promise<AnalyticsInterface> {
  return apiFetch(
    `analytics/bank-statistics-total/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function analyticsCashStatistics(
  params?: object,
): Promise<AnalyticsInterface> {
  return apiFetch(
    `analytics/cash-statistics/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function analyticsCashStatisticsTotal(
  params?: object,
): Promise<AnalyticsInterface> {
  return apiFetch(
    `analytics/cash-statistics-total/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function analyticsBankDocuments(
  params?: object,
): Promise<AnalyticsDocumentsInterface> {
  return apiFetch(
    `analytics/bank-documents/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function analyticsCashDocuments(
  params?: object,
): Promise<AnalyticsDocumentsInterface> {
  return apiFetch(
    `analytics/cash-documents/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function analyticsBankCash(
  params?: object,
): Promise<AnalyticsBankCashInterface> {
  return apiFetch(
    `analytics/bank-cash-amounts/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function analyticsBankCashTotal(
  params?: object,
): Promise<AnalyticsBankCashInterface> {
  return apiFetch(
    `analytics/bank-cash-amounts-total/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function analyticsEmployeeStats(
  params?: object,
): Promise<{ total_employees: number; sum_of_salaries: number }> {
  return apiFetch(
    `analytics/employee-stats/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function analyticsApartmentSales(
  params?: object,
): Promise<AnalyticsApartmentSalesInterface> {
  return apiFetch(
    `analytics/apartment-sales/${params ? ObjectToQueryString(params) : ""}`,
  );
}
export async function analyticsExpectedPaid(params?: object): Promise<AnalyticsApartmentSalesInterface> {
  return apiFetch(`analytics/expected-vs-paid/${params ? ObjectToQueryString(params) : ""}`);
}
