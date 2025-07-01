"use client";

import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import React from "react";

export default function RadioForm({
  options,
  Wrapper,
}: {
  options: { key: string; title: string }[];
  Wrapper?: React.ElementType;
}) {
  return (
    <RadioGroup
      aria-labelledby='demo-radio-buttons-group-label'
      defaultValue='female'
      name='radio-buttons-group'
    >
      {options.map((option, index) =>
        Wrapper ? (
          <Wrapper key={index}>
            <FormControlLabel
              value={option?.key || option}
              control={<Radio />}
              label={option.title}
            />
          </Wrapper>
        ) : (
          <FormControlLabel
            key={index}
            value={option?.key || option}
            control={<Radio />}
            label={option.title}
          />
        )
      )}
    </RadioGroup>
  );
}
