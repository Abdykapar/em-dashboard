import { enqueueSnackbar } from "notistack";
import { ApiError } from "@/services/errors";

/** First readable message of a DRF error body: `detail`, or the first field / non-field error. */
export function apiErrorMessage(error: unknown, fallback = "Не удалось сохранить"): string {
  if (!(error instanceof ApiError)) return fallback;
  if (error.status === 403) return "Нет доступа к разделу «Финансы» объекта";
  const body = error.detail;
  if (typeof body === "string") return body;
  if (body && typeof body === "object") {
    const record = body as Record<string, unknown>;
    if (typeof record.detail === "string") return record.detail;
    for (const value of Object.values(record)) {
      const first = Array.isArray(value) ? value[0] : value;
      if (typeof first === "string") return first;
    }
  }
  return fallback;
}

export const showApiError = (error: unknown, fallback?: string) =>
  enqueueSnackbar(apiErrorMessage(error, fallback), { variant: "error" });
