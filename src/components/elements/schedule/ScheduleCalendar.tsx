import AddIcon from "@/components/icons/AddIcon";
import useScheduleHook from "@/hooks/useScheduleHook";
import { DaysType } from "@/types/schedule";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";
import { BaseText2 } from "../Texts";
import { useAppSelector } from "@/store/hooks";

function prepareGridDays(days: DaysType[], totalWeeks: number) {
  const grid: (DaysType | null)[] = [];
  const first = days[0];
  const count = first.day === 0 ? 7 : first.day;
  for (let i = 1; i < count; i++) {
    grid.push(null);
  }
  grid.push(...days);

  const extraDays = totalWeeks * 7 - grid.length;

  for (let i = 0; i < extraDays; i++) {
    grid.push(null);
  }

  const weeks: Array<(DaysType | null)[]> = [];

  for (let i = 0; i < totalWeeks; i++) {
    const week = grid.slice(i * 7, (i + 1) * 7);

    weeks.push(week);
  }

  const dataByDays: Array<(DaysType | null)[]> = [];
  weeks.forEach((w) => {
    w.forEach((d, i) => {
      if (dataByDays[i]) {
        dataByDays[i].push(d);
      } else dataByDays[i] = [d];
    });
  });

  return { weeks, daysByWeek: dataByDays };
}

function ScheduleCellItem() {
  return (
    <Box className='schedule-cell-item'>
      <BaseText2>Lorem Ipsum has been...</BaseText2>
    </Box>
  );
}

function ScheduleItem({
  day,
  fullHeight,
  hideDayNumber,
}: {
  day: DaysType | null;
  fullHeight?: boolean;
  hideDayNumber?: boolean;
}) {
  return day ? (
    <Box
      className={`schedule-item ${day.isWeekend ? "grey" : ""} ${
        fullHeight ? "full-height" : ""
      }`}
    >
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

        {hideDayNumber ? null : <BaseText2>{day?.dayNumber}</BaseText2>}
      </Box>
    </Box>
  ) : (
    <Box className={`schedule-item ${fullHeight ? "full-height" : ""}`}></Box>
  );
}

function SchduleWeek({ item }: { item: (DaysType | null)[] }) {
  return (
    <Box className='schedule-week'>
      {item?.map((d, i) => (
        <ScheduleItem key={"days " + i} day={d} />
      ))}
    </Box>
  );
}

export default function ScheduleCalendar() {
  const calendarType = useAppSelector((state) => state.schedule.calendarType);
  const { days, totalWeeks, thisWeek } = useScheduleHook();
  const { weeks } = prepareGridDays(days, totalWeeks);

  const MonthlySchedule = () => {
    return weeks.map((w, i) => <SchduleWeek key={i} item={w} />);
  };
  const WeeklySchedule = () => {
    return (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
        }}
      >
        {thisWeek.map((d, i) => {
          return (
            <ScheduleItem fullHeight key={d?.dayNumber + "day " + i} day={d} />
          );
        })}
      </Box>
    );
  };
  return (
    <Box className='schedule-calendar'>
      {calendarType === "month" ? <MonthlySchedule /> : <WeeklySchedule />}
    </Box>
  );
}
