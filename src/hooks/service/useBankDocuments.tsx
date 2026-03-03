/* eslint-disable @typescript-eslint/no-explicit-any */
import { analyticsBankDocuments, AnalyticsDocumentsInterface } from "@/services/analytics.service";
import { useEffect, useState } from "react";

export function useBankDocuments(initialize: boolean = false) {
  const [data, setData] = useState<AnalyticsDocumentsInterface | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: any) => {
    setIsLoading(true);
    analyticsBankDocuments(params)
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
