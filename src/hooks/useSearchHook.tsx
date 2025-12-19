import debounce from "lodash.debounce";
import { useEffect, useRef } from "react";

export default function useSearchHook(fetch: (params: any) => void) {
  const fetchRef = useRef(fetch);

  useEffect(() => {
    fetchRef.current = fetch;
  }, [fetch]);

  // create debounced fn once
  const debouncedRef = useRef(
    debounce((value: string) => {
      fetchRef.current?.({ search: value, page: 0 });
    }, 500)
  );

  useEffect(() => {
    return () => {
      debouncedRef.current.cancel();
    };
  }, []);

  return { debouncedRef };
}
