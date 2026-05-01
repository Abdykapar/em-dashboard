/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Box, IconButton, Stack } from "@mui/material";
import ArrowLeft from "../../icons/ArrowLeft";
import ArrowRight from "../../icons/ArrowRight";
import BaseText, { BigText } from "../Texts";
import ParticipantsAvatar from "../ParticipantsAvatar";
import ScheduleCalendar from "./ScheduleCalendar";
import useScheduleHook from "@/hooks/useScheduleHook";
import { useAppSelector } from "@/store/hooks";
import { useMemo } from "react";
import { month } from "@/utils/contstants";

const days = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];

function DaysBlock() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        borderRadius: "8px",
        backgroundColor: "grey.200"
      }}
    >
      {days.map((d) => (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            height: "40px",
            padding: "0 16px",
            "&:not(:last-child)": {
              borderRight: "0.5px solid var(--mui-palette-text-primary)"
            }
          }}
          key={d}
        >
          <BaseText>{d}</BaseText>
        </Box>
      ))}
    </Box>
  );
}

export default function SimpleSchedule({ tab }: any) {
  const { goNext, goPrev } = useScheduleHook();
  const date = useAppSelector((state) => state.schedule.scheduleDate);
  const scheduleDate = useMemo(() => new Date(date), [date]);

  const scheduleTitle = useMemo(() => {
    const currentMonth = scheduleDate.getMonth();
    const currentYear = scheduleDate.getFullYear();
    return `${month[currentMonth]?.name} ${currentYear}`;
  }, [scheduleDate]);

  return (
    <Stack spacing={2}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Box sx={{ display: "flex" }}>
            <IconButton onClick={goPrev}>
              <ArrowLeft />
            </IconButton>
            <IconButton onClick={goNext}>
              <ArrowRight />
            </IconButton>
          </Box>

          <BigText>{scheduleTitle}</BigText>
        </Box>

        <ParticipantsAvatar users={tab?.members ?? []} />
      </Box>

      <DaysBlock />

      <ScheduleCalendar tab={tab} />
    </Stack>
  );
}
