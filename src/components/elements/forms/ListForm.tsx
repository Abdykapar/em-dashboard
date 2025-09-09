/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { List, ListItem, ListItemButton } from "@mui/material";
import React, { useContext } from "react";
import BaseText from "../Texts";
import { RoleInterface } from "@/services/role.service";
import SinglePageContext from "@/utils/context/SinglePageContext";

export default function ListForm({
  listItems,
}: {
  listItems: RoleInterface[];
}) {
  const context = useContext(SinglePageContext);

  const { value, setValue } = context ?? {};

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
            onClick={() =>
              setValue &&
              setValue((s: any) => ({
                ...s,
                role_name: item.name,
                role_id: item.id,
              }))
            }
            sx={{
              borderRadius: "8px",
              height: "40px",
              backgroundColor:
                value?.role_id === item.id
                  ? "var(--mui-palette-background-default)"
                  : "inherit",
              color:
                value?.role_id === item.id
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
