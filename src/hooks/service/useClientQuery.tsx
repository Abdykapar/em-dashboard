import { ClientInterface, getClient } from '@/services/user.service';
import { useEffect, useState } from 'react';

export function useClientQuery(id: string) {
  const [data, setData] = useState<ClientInterface | null>(null);

  const getData = () => {
    getClient(id).then((res) => {
      setData(res);
    });
  };

  useEffect(() => {
    getData();
  }, []);

  return { data, fetch: getData };
}
