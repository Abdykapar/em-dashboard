import { ClientInterface, getClient } from '@/services/user.service';
import { useEffect, useState } from 'react';

export function useClientQuery(id: string, initialize: boolean = true) {
  const [data, setData] = useState<ClientInterface | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (id: string) => {
    setIsLoading(true);
    getClient(id)
      .then((res) => {
        setData(res);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData(id);
  }, []);

  return { data, fetch: getData, isLoading };
}
