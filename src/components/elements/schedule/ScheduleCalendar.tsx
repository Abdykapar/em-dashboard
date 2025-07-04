import AddIcon from "@/components/icons/AddIcon";
import useScheduleHook from "@/hooks/useScheduleHook";
import { DaysType } from "@/types/schedule";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";
import BaseText, { BaseText2 } from "../Texts";

function prepareGridDays(days: DaysType[], totalWeeks: number) {
  const grid: DaysType[] = [];
  const first = days[0];
  for (let i = 1; i < first.day; i++) {
    grid.push(null);
  }
  grid.push(...days);

  const extraDays = totalWeeks * 7 - grid.length;

  for (let i = 0; i < extraDays; i++) {
    grid.push(null);
  }

  const weeks: Array<DaysType[]> = [];

  for (let i = 0; i < totalWeeks; i++) {
    const week = grid.slice(i * 7, (i + 1) * 7);

    weeks.push(week);
  }

  return weeks;
}

function ScheduleCellItem() {
  return (
    <Box className='schedule-cell-item'>
      <BaseText2>Lorem Ipsum has been...</BaseText2>
    </Box>
  );
}

function ScheduleItem({ day }: { day: DaysType }) {
  return day ? (
    <Box className={`schedule-item ${day.isWeekend ? "grey" : ""}`}>
      <Stack spacing='4px'>
        <ScheduleCellItem />
        <ScheduleCellItem />
      </Stack>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {day && (
          <IconButton>
            <AddIcon />
          </IconButton>
        )}

        <BaseText2>{day?.dayNumber}</BaseText2>
      </Box>
    </Box>
  ) : (
    <Box className='schedule-item'></Box>
  );
}

function SchduleWeek({ item }: { item: DaysType[] }) {
  return (
    <Box className='schedule-week'>
      {item.map((d, i) => (
        <ScheduleItem key={"days " + i} day={d} />
      ))}
    </Box>
  );
}

export default function ScheduleCalendar() {
  const { days, totalWeeks } = useScheduleHook();
  const weeks = prepareGridDays(days, totalWeeks);
  return (
    <Box className='schedule-calendar'>
      {weeks.map((w, i) => (
        <SchduleWeek key={i} item={w} />
      ))}
    </Box>
  );
}
