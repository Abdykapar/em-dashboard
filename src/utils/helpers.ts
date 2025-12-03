/* eslint-disable @typescript-eslint/no-explicit-any */
export function ObjectToQueryString(obj: Record<string, any>): string {
  const str = Object.keys(obj)
    .map((key) => {
      if (Array.isArray(obj[key])) {
        return obj[key]
          .map((item: any) => encodeURIComponent(key) + '=' + encodeURIComponent(item))
          .join('&');
      } else if (obj[key] !== undefined && obj[key] !== null) {
        return encodeURIComponent(key) + '=' + encodeURIComponent(obj[key]);
      } else {
        return '';
      }
    })
    .filter((part) => part.length > 0)
    .join('&');
  return str ? `?${str}` : '';
}
