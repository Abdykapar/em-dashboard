/* eslint-disable @typescript-eslint/no-explicit-any */
import { AnalyticsInterface } from "@/services/analytics.service";
import { LineChart } from "@mui/x-charts/LineChart";

const month = [
  {
    key: 1,
    label: "Янв",
  },
  {
    key: 2,
    label: "Фев",
  },
  {
    key: 3,
    label: "Мар",
  },
  {
    key: 4,
    label: "Апр",
  },
  {
    key: 5,
    label: "Май",
  },
  {
    key: 6,
    label: "Июн",
  },
  {
    key: 7,
    label: "Июл",
  },
  {
    key: 8,
    label: "Авг",
  },
  {
    key: 9,
    label: "Сен",
  },
  {
    key: 10,
    label: "Окт",
  },
  {
    key: 11,
    label: "Ноя",
  },
  {
    key: 12,
    label: "Дек",
  },
];

const compactFormatter = new Intl.NumberFormat("en", {
  notation: "compact",
  compactDisplay: "short",
});

export default function BasicArea({ data }: { data: AnalyticsInterface }) {
  const monthLabels = month.map((m) => m.label);
  const normalizedData = Array.from({ length: 12 }, (_, index) => {
    const found = data?.data?.months.find((m: any) => m.month === index);

    return {
      income: found?.income ?? 0,
      expense: found?.expense ?? 0,
      profit: found?.profit ?? 0,
    };
  });

  const incomeData = normalizedData.map((m) => m.income);
  const expenseData = normalizedData.map((m) => m.expense);
  const profitData = normalizedData.map((m) => m.profit);
  return (
    <LineChart
      xAxis={[
        {
          scaleType: "point",
          data: monthLabels,
        },
      ]}
      yAxis={[
        {
          valueFormatter: (value: number) => compactFormatter.format(value),
        },
      ]}
      series={[
        {
          data: incomeData,
          label: "Поступление",
          color: "#22C55E",
        },
        {
          data: expenseData,
          label: "Расходы",
          color: "#EF4444",
        },
        {
          data: profitData,
          label: "Маржа",
          area: true,
          color: "#2664EB", // line color
        },
      ]}
      height={280}
      sx={{
        "& .MuiAreaElement-root": {
          fill: "url(#profitGradient)",
        },
        "& .MuiLineElement-root": {
          strokeWidth: 1,
        },
      }}
    >
      <defs>
        <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A3F1B7" />
          <stop offset="100%" stopColor="rgba(163, 241, 183, 0)" />
        </linearGradient>
      </defs>
    </LineChart>
  );
}
