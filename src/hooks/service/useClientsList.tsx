import { ClientInterface, clientList } from '@/services/user.service';
import { useEffect, useState } from 'react';

export function useClientsList() {
  const [data, setData] = useState<ClientInterface[] | []>([]);

  const getData = () => {
    clientList().then((res) => {
      setData(res.results);
    });
  };

  useEffect(() => {
    getData();
  }, []);

  return { data, fetch: getData };
}
