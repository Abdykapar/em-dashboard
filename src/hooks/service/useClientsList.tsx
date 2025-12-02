import { ClientInterface, clientList } from '@/services/user.service';
import { useEffect, useState } from 'react';

export function useClientsList() {
  const [data, setData] = useState<ClientInterface[] | []>([]);
  const [count, setCount] = useState<number>(0);

  const getData = () => {
    clientList().then((res) => {
      setData(res.results);
      setCount(res.count);
    });
  };

  useEffect(() => {
    getData();
  }, []);

  return { data, fetch: getData, count };
}
