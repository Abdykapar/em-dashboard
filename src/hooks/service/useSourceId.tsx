import { dataSourceId, SourceInterface } from "@/services/building.service";
import { useState } from "react";

export function useSourceId() {
  const [data, setData] = useState<SourceInterface | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (id: string) => {
    setIsLoading(true);
    dataSourceId(id)
      .then((res) => {
        setData(res);
      })
      .finally(() => setIsLoading(false));
  };

  return { data, fetch: getData, isLoading, setData };
}
