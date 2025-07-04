import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface ScheduleState {
  scheduleDate: Date;
}

const initialState = {
  scheduleDate: new Date(),
} satisfies ScheduleState as ScheduleState;

const scheduleSlice = createSlice({
  name: "schedule",
  initialState,
  reducers: {
    setScheduleDate(state, action: PayloadAction<Date>) {
      state.scheduleDate = action.payload;
    },
  },
});

export const { setScheduleDate } = scheduleSlice.actions;
export default scheduleSlice.reducer;
