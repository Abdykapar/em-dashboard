/* eslint-disable @typescript-eslint/no-explicit-any */
export function ObjectToQueryString(obj: Record<string, any>): string {
  const str = Object.keys(obj)
    .map((key) => {
      if (Array.isArray(obj[key])) {
        return obj[key]
          .map(
            (item: any) =>
              encodeURIComponent(key) + "=" + encodeURIComponent(item)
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
  many: string
): string => {
  const mod10 = value % 10;
  const mod100 = value % 100;

  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
};

export function OverdueCount(days?: number | null): string {
  if (days === null || days === undefined || Number.isNaN(Number(days)))
    return "";

  const totalDays = Math.max(0, Math.floor(Number(days)));

  if (totalDays < 30) {
    return `${totalDays} ${getPlural(totalDays, "д", "д", "д")}`;
  }

  const months = Math.floor(totalDays / 30);
  if (months < 12) {
    return `${months} ${getPlural(months, "м", "м", "м")}`;
  }

  const years = Math.floor(months / 12);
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
