import { getMetaData, MetaDataResponse } from "@/services/metadata.service";
import { useEffect, useState } from "react";

export function useMetaDataQuery(initialize: boolean = true) {
  const [data, setData] = useState<MetaDataResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = () => {
    setIsLoading(true);
    getMetaData()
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
