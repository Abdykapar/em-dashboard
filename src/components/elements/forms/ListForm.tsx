"use client";

import { List, ListItem, ListItemButton } from "@mui/material";
import React from "react";
import BaseText from "../Texts";

export default function ListForm({
  listItems,
  selected,
  onSelect,
}: {
  listItems: string[];
  selected?: string | null;
  onSelect?: (item: string) => void;
}) {
  return (
    <List
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
      }}
    >
      {listItems.map((item, index) => (
        <ListItem key={index} component='div' disablePadding>
          <ListItemButton
            onClick={() => onSelect && onSelect(item)}
            sx={{
              borderRadius: "8px",
              height: "40px",
              backgroundColor:
                selected === item
                  ? "var(--mui-palette-background-default)"
                  : "inherit",
              color:
                selected === item
                  ? "var(--mui-palette-primary-main)"
                  : "inherit",
            }}
          >
            <BaseText>{item}</BaseText>
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
