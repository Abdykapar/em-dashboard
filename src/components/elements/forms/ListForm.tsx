/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { List, ListItem, ListItemButton } from "@mui/material";
import React from "react";
import BaseText from "../Texts";
import { RoleInterface } from "@/services/role.service";
import { useFormikContext } from "formik";

export default function ListForm({
  listItems,
  name,
}: {
  listItems: RoleInterface[];
  name: string;
}) {
  const { values, setFieldValue } = useFormikContext<Record<string, any>>();

  return (
    <List
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
      }}
    >
      {listItems.map((item, index) => (
        <ListItem key={index} component="div" disablePadding>
          <ListItemButton
            onClick={() => setFieldValue && setFieldValue(name, item.id)}
            sx={{
              borderRadius: "8px",
              height: "40px",
              backgroundColor:
                values?.[name] === item.id
                  ? "var(--mui-palette-background-default)"
                  : "inherit",
              color:
                values?.[name] === item.id
                  ? "var(--mui-palette-primary-main)"
                  : "inherit",
            }}
          >
            <BaseText>{item.name}</BaseText>
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
