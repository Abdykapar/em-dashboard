import { CalendarType } from "@/utils/contstants";

export interface DaysType {
  date: Date;
  day: number;
  dayNumber: number;
  isWeekend: boolean;
}

export type CalendarTypeType = (typeof CalendarType)[keyof typeof CalendarType];
