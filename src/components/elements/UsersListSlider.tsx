import { Stack } from "@mui/material";
import React from "react";
import SimpleSlider from "./forms/SimpleSlider";

export default function UsersListSlider({
  handleClick,
}: {
  handleClick: () => void;
}) {
  return (
    <Stack spacing={2}>
      <SimpleSlider
        handleClick={handleClick}
        firstMark='Анна Де Армас'
        lastMark='1500 000 100%'
        midTrack={{
          label: "450 000 40%",
          position: "40%",
        }}
        disabled
      />
      <SimpleSlider
        firstMark='Анна Де Армас'
        lastMark='1500 000 100%'
        midTrack={{
          label: "450 000 40%",
          position: "40%",
        }}
        disabled
        handleClick={handleClick}
      />
      <SimpleSlider
        firstMark='Анна Де Армас'
        lastMark='1500 000 100%'
        midTrack={{
          label: "450 000 40%",
          position: "40%",
        }}
        disabled
        handleClick={handleClick}
      />
      <SimpleSlider
        firstMark='Анна Де Армас'
        lastMark='1500 000 100%'
        midTrack={{
          label: "450 000 40%",
          position: "40%",
        }}
        disabled
        handleClick={handleClick}
      />
      <SimpleSlider
        firstMark='Анна Де Армас'
        lastMark='1500 000 100%'
        midTrack={{
          label: "450 000 40%",
          position: "40%",
        }}
        disabled
        handleClick={handleClick}
      />
      <SimpleSlider
        firstMark='Анна Де Армас'
        lastMark='1500 000 100%'
        midTrack={{
          label: "450 000 40%",
          position: "40%",
        }}
        disabled
        handleClick={handleClick}
      />
    </Stack>
  );
}
