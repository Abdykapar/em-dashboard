import React from "react";
import { Delivery } from "../data";
import { OpenDialog } from "../forms/FinanceDialogs";
import { CardHeader, Legend } from "../shared/ui";
import { PlusIcon, TruckIcon } from "../shared/icons";
import DeliveriesChart, { deliveryRangeLabel } from "./DeliveriesChart";
import type { MaterialLookup } from "./SkladTab";

const LEGEND = [
  { color: "var(--green)", label: "Доставлено" },
  { color: "var(--green-soft)", border: "var(--green)", label: "Ожидается" },
  { color: "var(--red)", label: "Задержка" },
];

export default function DeliveriesCard({ deliveries, materialById, openDialog }: {
  deliveries: Delivery[];
  materialById: MaterialLookup;
  openDialog: OpenDialog;
}) {
  return (
    <div className="card">
      <CardHeader icon={<TruckIcon />} title="График поставок" sub={deliveryRangeLabel(deliveries)}>
        <Legend items={LEGEND} variant="line" />
        <button className="btn-sm btn-primary" onClick={() => openDialog({ kind: "delivery" })}><PlusIcon size={14} /> Поставка</button>
      </CardHeader>
      <DeliveriesChart deliveries={deliveries} materialById={materialById} />
    </div>
  );
}
