/* eslint-disable @typescript-eslint/no-explicit-any */
import { conversationList } from "@/services/conversation.service";
import { useEffect, useState } from "react";

export function useConversations(params?: any, initialize: boolean = true) {
  const [data, setData] = useState<any[]>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: any) => {
    setIsLoading(true);
    conversationList(params)
      .then((res: any) => {
        setData(res.results);
        setCount(res.count);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData(params);
  }, []);

  return { data, fetch: getData, isLoading, count };
}
