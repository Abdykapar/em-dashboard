/* eslint-disable @typescript-eslint/no-explicit-any */
import moment from "moment";

export function ObjectToQueryString(obj: Record<string, any>): string {
  const str = Object.keys(obj)
    .map((key) => {
      if (Array.isArray(obj[key])) {
        return obj[key]
          .map(
            (item: any) =>
              encodeURIComponent(key) + "=" + encodeURIComponent(item),
          )
          .join("&");
      } else if (obj[key] !== undefined && obj[key] !== null) {
        return encodeURIComponent(key) + "=" + encodeURIComponent(obj[key]);
      } else {
        return "";
      }
    })
    .filter((part) => part.length > 0)
    .join("&");
  return str ? `?${str}` : "";
}

const getPlural = (
  value: number,
  one: string,
  few: string,
  many: string,
): string => {
  const mod10 = value % 10;
  const mod100 = value % 100;

  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
};

export function OverdueCount(
  count: number | null | undefined,
  frequency: string,
): string {
  if (count === null || count === undefined || Number.isNaN(Number(count)))
    return "";

  let totalDays = 0;
  if (frequency === "День") {
    totalDays = count;
  } else if (frequency === "Месяц") {
    totalDays = count * 30;
  } else if (frequency === "Квартал") {
    totalDays = count * 90;
  } else if (frequency === "Год") {
    totalDays = count * 365;
  }

  if (totalDays < 30) {
    return `${totalDays} ${getPlural(totalDays, "д", "д", "д")}`;
  }

  if (totalDays < 365) {
    const months = Math.floor(totalDays / 30);
    return `${months} ${getPlural(months, "м", "м", "м")}`;
  }

  const years = Math.floor(totalDays / 365);
  return `${years} ${getPlural(years, "г", "г", "л")}`;
}

export function FormatNumberWithSpaces(amount?: number | string): string {
  if (amount === null || amount === undefined) return "";

  const [integerPart, decimalPart] = String(amount)
    .replace(/\s+/g, "")
    .split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
}

export function paymentAmount(amount?: number) {
  return amount ? `${FormatNumberWithSpaces(amount)} сом` : "0 сом";
}

/**
 * Amount due for the current period: the schedule dated today, otherwise the one
 * in the current month. Falls back to client.monthly_payment.
 */
export function currentMonthlyPayment(client?: {
  monthly_payment?: number;
  payment_schedules?: any[];
} | null): number | undefined {
  const today = moment().format("YYYY-MM-DD");
  const schedules = client?.payment_schedules ?? [];
  const current =
    schedules.find((s) => s.payment_date === today) ??
    schedules.find((s) => moment(s.payment_date, "YYYY-MM-DD").isSame(today, "month"));
  return current?.amount_income != null ? Number(current.amount_income) : client?.monthly_payment;
}

export function JoinStrings(
  strings: (string | undefined | null)[],
  separator = " ",
): string {
  return strings.filter((s) => s).join(separator);
}

export const compactFormatter = new Intl.NumberFormat("en", {
  notation: "compact",
  compactDisplay: "short",
});

export const formatDate = (date: string): string => {
  const dateObj = new Date(date);
  return dateObj.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
