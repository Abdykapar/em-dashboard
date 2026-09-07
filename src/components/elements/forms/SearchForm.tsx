"use client";

import React, { useState } from "react";
import BaseInputForm from "./BaseInputForm";
import SearchIcon from "@/components/icons/SearchIcon";
import { Avatar, Box, Stack } from "@mui/material";
import BaseText, { BaseText2 } from "../Texts";

type SearchResult = {
  id: string | number;
  title: string;
  subtitle?: string;
  image?: string | null;
};

export default function SearchForm({
  results = [],
  isLoading = false,
  emptyText = "Ничего не найдено",
  placeholder = "Поиск ...",
  onSearch,
  onSelect
}: {
  results?: SearchResult[];
  isLoading?: boolean;
  emptyText?: string;
  placeholder?: string;
  onSearch?: (value: string) => void;
  onSelect?: (result: SearchResult) => void;
}) {
  const [search, setSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const visibleResults = results;
  const showResults = isFocused;

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearch(value);
    onSearch?.(value);
  };

  const handleFocus = () => {
    setIsFocused(true);
    onSearch?.(search);
  };

  return (
    <Box sx={{ position: "relative", width: "100%" }}>
      <BaseInputForm
        fullWidth
        placeholder={placeholder}
        Icon={SearchIcon}
        value={search}
        handleChange={handleSearch}
        inputProps={{
          onFocus: handleFocus,
          onBlur: () => setTimeout(() => setIsFocused(false), 150)
        }}
      />
      {showResults && (
        <Box
          sx={{
            position: "absolute",
            top: "calc(100% + 8px)",
            left: 0,
            zIndex: 10,
            width: "100%",
            backgroundColor: "background.paper",
            borderRadius: "8px",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.18)",
            maxHeight: "320px",
            overflowY: "auto"
          }}
        >
          {isLoading ? (
            <Box sx={{ padding: "12px 14px" }}>
              <BaseText2>Поиск...</BaseText2>
            </Box>
          ) : visibleResults.length > 0 ? (
            <Stack>
              {visibleResults.map((result) => (
                <Box
                  key={result.id}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    onSelect?.(result);
                    setTimeout(() => setIsFocused(false), 150);
                  }}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 12px",
                    cursor: onSelect ? "pointer" : "default",
                    "&:hover": {
                      backgroundColor: "secondary.main"
                    }
                  }}
                >
                  {result.image && <Avatar src={result.image} sx={{ width: 32, height: 32 }} />}
                  <Stack spacing={0.5} sx={{ minWidth: 0 }}>
                    <BaseText sxStyle={{ color: "grey.300" }}>{result.title}</BaseText>
                    {result.subtitle && (
                      <BaseText2 sxStyle={{ color: "grey.300" }}>{result.subtitle}</BaseText2>
                    )}
                  </Stack>
                </Box>
              ))}
            </Stack>
          ) : (
            <Box sx={{ padding: "12px 14px" }}>
              <BaseText2>{emptyText}</BaseText2>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
