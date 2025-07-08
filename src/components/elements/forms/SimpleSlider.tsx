import { Slider } from "@mui/material";
import React from "react";

const styles = {
  ".MuiSlider-markLabel": {
    top: "-15px",
    color: "text.primary",
  },
  ".MuiSlider-track": {
    backgroundColor: "#A3F1B7",
    borderColor: "#A3F1B7",
  },
  ".MuiSlider-rail": {
    backgroundColor: "#EEEFF2",
  },
  ".MuiSlider-mark": {
    backgroundColor: "inherit",
  },
  ".MuiSlider-thumb": {
    backgroundColor: "#2BA81D",
  },
  height: "8px",
};

const marks = [
  {
    value: 0,
    label: "0",
  },
  {
    value: 100,
    label: "100",
  },
];

export default function SimpleSlider() {
  return (
    <Slider
      defaultValue={50}
      aria-label='Default'
      valueLabelDisplay='auto'
      marks={marks}
      sx={styles}
    />
  );
}
