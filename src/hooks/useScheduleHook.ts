import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setScheduleDate } from '@/store/slices/scheduleSlice';
import { DaysType } from '@/types/schedule';
import { CalendarType } from '@/utils/contstants';
import { useCallback, useMemo } from 'react';

export default function useScheduleHook() {
  const todayString = useAppSelector((state) => state.schedule.scheduleDate);
  const today = useMemo(() => new Date(todayString), [todayString]);

  const calendarType = useAppSelector((state) => state.schedule.calendarType);
  const dispatch = useAppDispatch();
  const year = useMemo(() => today.getFullYear(), [today]);
  const month = useMemo(() => today.getMonth(), [today]);
  // First day of the month
  const firstDay = useMemo(() => new Date(year, month, 1), [month, year]);
  // Last day of the month
  const lastDay = useMemo(() => new Date(year, month + 1, 0), [month, year]);

  // Get total days in month
  const daysInMonth = useMemo(() => lastDay.getDate(), [lastDay]);

  const totalWeeks = useMemo(() => {
    // Get first day of week (0-6)
    const firstDayOfWeek = firstDay.getDay();

    // Get last day of month
    const daysInMonth = lastDay.getDate();

    // Calculate total calendar cells needed
    const totalCells = (firstDayOfWeek === 0 ? 7 : firstDayOfWeek) + daysInMonth;

    // Return number of complete weeks needed
    return Math.ceil(totalCells / 7);
  }, [firstDay, lastDay]);

  const days: DaysType[] = useMemo(() => {
    const ds = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      ds.push({
        date: date,
        day: date.getDay(),
        dayNumber: day,
        isWeekend: date.getDay() === 0
      });
    }
    return ds;
  }, [year, month, daysInMonth]);

  const thisWeek = useMemo(() => {
    const days: DaysType[] = [];

    // Get the start of the week (Sunday)
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + 1);

    // Generate 7 days starting from Sunday
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      days.push({
        date: day,
        day: day.getDay(),
        dayNumber: day.getDate(),
        isWeekend: day.getDay() === 0
      });
    }

    return days;
  }, [today]);

  const next = useCallback(() => {
    if (calendarType === CalendarType.MONTHLY) return dispatch(setScheduleDate(new Date(year, month + 1)));
    const newDate = new Date(today);
    newDate.setDate(newDate.getDate() + 7);
    return dispatch(setScheduleDate(newDate));
  }, [dispatch, year, month, calendarType, today]);

  const prev = useCallback(() => {
    if (calendarType === CalendarType.MONTHLY) return dispatch(setScheduleDate(new Date(year, month - 1)));
    const newDate = new Date(today);
    newDate.setDate(newDate.getDate() - 7);
    return dispatch(setScheduleDate(newDate));
  }, [dispatch, year, month, calendarType, today]);

  return {
    today,
    month,
    year,
    days,
    totalWeeks,
    goNext: next,
    goPrev: prev,
    thisWeek
  };
}
