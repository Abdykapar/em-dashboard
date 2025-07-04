import { configureStore } from "@reduxjs/toolkit";
import scheduleSlice from "./slices/scheduleSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      schedule: scheduleSlice,
    },
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
