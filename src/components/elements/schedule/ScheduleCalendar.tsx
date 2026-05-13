/* eslint-disable @typescript-eslint/no-explicit-any */
import AddIcon from "@/components/icons/AddIcon";
import useScheduleHook from "@/hooks/useScheduleHook";
import { DaysType } from "@/types/schedule";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useCallback, useEffect, useMemo } from "react";
import { BaseText2 } from "../Texts";
import { useAppSelector } from "@/store/hooks";
import TaskCreateItem from "@/components/pages/tasks/TaskCreateItem";
import useModalHook from "@/hooks/useModalHook";
import { useTasksList } from "@/hooks/service/useTasksList";
import moment from "moment";
import ClockIcon from "@/components/icons/ClockIcon";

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

function ScheduleCellItem({
  data,
  handleClick,
  readonly = false,
}: {
  data: any;
  handleClick: () => void;
  readonly?: boolean;
}) {
  return (
    <Box
      className={`schedule-cell-item ${readonly ? "readonly" : ""}`}
      onClick={readonly ? undefined : handleClick}
    >
      <Stack spacing="2px">
        <BaseText2 sxStyle={{ wordBreak: "break-all" }}>
          {data.description?.length > 50
            ? data.description?.substr(0, 50) + "..."
            : data.description}
        </BaseText2>

        <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <ClockIcon />
          <BaseText2>{moment(data.date).format("HH:mm")}</BaseText2>
        </Box>
      </Stack>
    </Box>
  );
}

function ScheduleItem({
  day,
  fullHeight,
  hideDayNumber,
  tab,
  fetchTasks,
  tasks,
}: {
  day: DaysType | null;
  fullHeight?: boolean;
  hideDayNumber?: boolean;
  tab: any;
  fetchTasks: () => void;
  tasks?: any[];
}) {
  const { setOpen, Modal: TaskModal } = useModalHook(TaskCreateItem);
  const [selectedTask, setSelectedTask] = React.useState<any>(null);
  return day ? (
    <Box
      className={`schedule-item ${day.isWeekend ? "grey" : ""} ${fullHeight ? "full-height" : ""}`}
    >
      <Stack
        spacing="4px"
        sx={{ height: "calc(100% - 35px)", overflowY: "auto" }}
      >
        {tasks?.map((t: any) => (
          <ScheduleCellItem
            key={t.id}
            data={t}
            handleClick={() => {
              setSelectedTask(t);
              setOpen(true);
            }}
          />
        ))}
      </Stack>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "absolute",
          bottom: "0px",
          padding: "0 8px 8px",
          left: "2px",
          right: "2px",
        }}
      >
        {day && (
          <IconButton
            onClick={() => {
              setOpen(true);
              setSelectedTask(null);
            }}
            size="small"
          >
            <AddIcon />
          </IconButton>
        )}

        {hideDayNumber ? null : <BaseText2>{day?.dayNumber}</BaseText2>}
      </Box>

      <TaskModal
        tab={tab}
        currentDay={day}
        data={selectedTask}
        fetchTasks={fetchTasks}
      />
    </Box>
  ) : (
    <Box className={`schedule-item ${fullHeight ? "full-height" : ""}`}></Box>
  );
}

function SchduleWeek({
  item,
  tab,
  fetchTasks,
  tasks,
  getTasksForDay,
}: {
  item: (DaysType | null)[];
  tab: any;
  fetchTasks: () => void;
  tasks?: any[];
  getTasksForDay: (day: DaysType | null) => any[];
}) {
  console.log("week tasks", tasks);
  return (
    <Box className="schedule-week">
      {item?.map((d, i) => (
        <ScheduleItem
          fetchTasks={fetchTasks}
          tab={tab}
          key={"days " + i}
          day={d}
          tasks={getTasksForDay(d)}
        />
      ))}
    </Box>
  );
}

export default function ScheduleCalendar({ tab }: any) {
  const calendarType = useAppSelector((state) => state.schedule.calendarType);
  const { days, totalWeeks, thisWeek } = useScheduleHook();
  const { weeks } = prepareGridDays(days, totalWeeks);
  const date = useAppSelector((state) => state.schedule.scheduleDate);
  const scheduleDate = useMemo(() => new Date(date), [date]);
  const { data: tasks, fetch: fetchTasks } = useTasksList(null, false);

  const fetchData = useCallback(() => {
    const startOfMonth = moment(scheduleDate)
      .startOf("month")
      .format("YYYY-MM-DD");
    const endOfMonth = moment(scheduleDate).endOf("month").format("YYYY-MM-DD");
    fetchTasks({
      board: tab?.id,
      date_from: startOfMonth,
      date_to: endOfMonth,
    });
  }, [fetchTasks, tab, scheduleDate]);

  useEffect(() => {
    if (tab) {
      fetchData();
    }
  }, [tab, date]);

  const getTasksForDay = (day: DaysType | null) => {
    if (!day) return [];
    return tasks.filter((t: any) => {
      const taskDate = moment(t.date);
      return (
        taskDate.date() === day.dayNumber &&
        taskDate.month() === scheduleDate.getMonth() &&
        taskDate.year() === scheduleDate.getFullYear()
      );
    });
  };

  const getTasksForWeek = (week: (DaysType | null)[]) => {
    const weekTasks: any[] = [];
    week.forEach((day) => {
      if (day) {
        const dayTasks = getTasksForDay(day);
        weekTasks.push(...dayTasks);
      }
    });
    return weekTasks;
  };

  const MonthlySchedule = () => {
    return weeks.map((w, i) => (
      <SchduleWeek
        tasks={getTasksForWeek(w)}
        tab={tab}
        key={i}
        item={w}
        fetchTasks={fetchData}
        getTasksForDay={getTasksForDay}
      />
    ));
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
            <ScheduleItem
              tab={tab}
              fullHeight
              key={d?.dayNumber + "day " + i}
              day={d}
              fetchTasks={fetchData}
              tasks={getTasksForDay(d)}
            />
          );
        })}
      </Box>
    );
  };
  return (
    <Box className="schedule-calendar">
      {calendarType === "month" ? <MonthlySchedule /> : <WeeklySchedule />}
    </Box>
  );
}
