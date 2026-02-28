import { analyticsCashStatistics, AnalyticsInterface } from "@/services/analytics.service";
import { useEffect, useState } from "react";

export function useCashStatistics(initialize: boolean = false) {
  const [data, setData] = useState<AnalyticsInterface | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = () => {
    setIsLoading(true);
    analyticsCashStatistics()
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
