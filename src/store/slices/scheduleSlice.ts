import { CalendarTypeType } from "@/types/schedule";
import { CalendarType } from "@/utils/contstants";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface ScheduleState {
  scheduleDate: Date;
  calendarType: CalendarTypeType;
}

const initialState = {
  scheduleDate: new Date(),
  calendarType: CalendarType.MONTHLY,
} satisfies ScheduleState as ScheduleState;

const scheduleSlice = createSlice({
  name: "schedule",
  initialState,
  reducers: {
    setScheduleDate(state, action: PayloadAction<Date>) {
      state.scheduleDate = action.payload;
    },
    setCalendarType(state, action: PayloadAction<CalendarTypeType>) {
      state.calendarType = action.payload;
    },
  },
});

export const { setScheduleDate, setCalendarType } = scheduleSlice.actions;
export default scheduleSlice.reducer;
