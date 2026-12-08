import React from "react";
import { Delivery, Material, Operation } from "../data";
import { fmtTenge, sumBy } from "../utils";
import StatCard from "../shared/StatCard";
import { BoxIcon, MoneyIcon, TrendDownIcon, TrendUpIcon, WarningIcon } from "../shared/icons";
import type { MaterialLookup } from "./SkladTab";

interface Props {
  materials: Material[];
  operations: Operation[];
  deliveries: Delivery[];
  materialById: MaterialLookup;
}

export default function SkladKpis({ materials, operations, deliveries, materialById }: Props) {
  const critical = materials.filter((m) => m.qty / m.norm < 0.15).length;
  const low = materials.filter((m) => m.qty / m.norm < 0.35).length;
  const delivered = deliveries.filter((d) => d.status === "done");
  const deliveredValue = sumBy(delivered, (d) => (materialById(d.mat)?.price || 0) * d.qty);
  const todayOps = operations.filter((o) => o.date === "сегодня");

  return (
    <div className="stats-row">
      <StatCard badge="Склад" color="var(--blue)" coloredValue icon={<BoxIcon />} value={materials.length} label="Позиций на складе" sub={materials.filter((m) => m.qty > 0).length + " в наличии"} />
      <StatCard badge="Приход" color="var(--green)" coloredValue icon={<TrendUpIcon />} value={delivered.length} label="Поставок за месяц" sub={fmtTenge(deliveredValue)} subColor="var(--green)" />
      <StatCard
        badge="Расход"
        color="var(--orange)"
        coloredValue
        icon={<TrendDownIcon />}
        value={todayOps.filter((o) => o.type === "out").length}
        label="Операций списания"
        sub={todayOps.length + " всего"}
        subColor="var(--orange)"
      />
      <StatCard
        badge="Критично"
        color="var(--red)"
        coloredValue
        icon={<WarningIcon />}
        value={critical}
        label="Позиций мало"
        sub={critical > 0 ? low + " позиций мало" : "Всё в норме ✓"}
        subColor={critical > 0 ? "var(--red)" : "var(--green)"}
      />
      <StatCard
        badge="Стоимость"
        color="var(--purple)"
        coloredValue
        valueSize={16}
        icon={<MoneyIcon />}
        value={fmtTenge(sumBy(materials, (m) => m.qty * m.price))}
        label="Остатки на складе"
        sub="плановая оценка"
      />
    </div>
  );
}
