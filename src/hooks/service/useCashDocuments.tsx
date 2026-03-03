/* eslint-disable @typescript-eslint/no-explicit-any */
import { analyticsCashDocuments, AnalyticsDocumentsInterface } from "@/services/analytics.service";
import { useEffect, useState } from "react";

export function useCashDocuments(initialize: boolean = false) {
  const [data, setData] = useState<AnalyticsDocumentsInterface | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: any) => {
    setIsLoading(true);
    analyticsCashDocuments(params)
      .then((res) => {
        setData(res);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData();
  }, []);

  return { data, fetch: getData, isLoading };
}
