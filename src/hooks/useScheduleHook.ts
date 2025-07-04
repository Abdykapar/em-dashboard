import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setScheduleDate } from "@/store/slices/scheduleSlice";
import { DaysType } from "@/types/schedule";
import { useCallback, useMemo } from "react";

export default function useScheduleHook() {
  const today = useAppSelector((state) => state.schedule.scheduleDate);
  const dispatch = useAppDispatch();
  const year = useMemo(() => today.getFullYear(), [today]);
  const month = useMemo(() => today.getMonth(), [today]);
  // First day of the month
  const firstDay = useMemo(() => new Date(year, month, 1), [today]);
  // Last day of the month
  const lastDay = useMemo(() => new Date(year, month + 1, 0), [today]);

  // Get day of week for first day (0 = Sunday, 1 = Monday, etc.)
  const firstDayOfWeek = useMemo(() => firstDay.getDay(), [firstDay]);
  // Get total days in month
  const daysInMonth = useMemo(() => lastDay.getDate(), [lastDay]);

  // Calculate weeks
  const totalWeeks = useMemo(
    () => Math.ceil((firstDayOfWeek + daysInMonth) / 7),
    [firstDayOfWeek, daysInMonth]
  );

  const days: DaysType[] = useMemo(() => {
    const ds = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      ds.push({
        date: date,
        day: date.getDay(),
        dayNumber: day,
        isWeekend: date.getDay() === 0,
      });
    }
    return ds;
  }, [year, month, daysInMonth]);

  const nextMonth = useCallback(() => {
    return dispatch(setScheduleDate(new Date(year, month + 1)));
  }, [setScheduleDate, dispatch, year, month]);

  const prevMonth = useCallback(() => {
    return dispatch(setScheduleDate(new Date(year, month - 1)));
  }, [setScheduleDate, dispatch, year, month]);

  return {
    today,
    month,
    year,
    days,
    totalWeeks,
    goNextMonth: nextMonth,
    goPrevMonth: prevMonth,
  };
}
