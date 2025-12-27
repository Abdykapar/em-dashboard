/* eslint-disable @typescript-eslint/no-explicit-any */
import debounce from "lodash.debounce";
import React, { useCallback, useEffect, useRef } from "react";

export default function InputSearchForm({
  Component,
  fetch,
  setSearch,
}: {
  Component: React.ElementType;
  fetch: (params: any) => void;
  setSearch: (v: string) => void;
}) {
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

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
      debouncedRef.current(e.target.value);
    },
    [setSearch]
  );

  return <Component handleChange={handleSearch} />;
}
