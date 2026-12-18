import React from "react";
import { Delivery, Material, Need, Operation } from "../data";
import { OpenDialog } from "../forms/FinanceDialogs";
import MaterialsTable from "./MaterialsTable";
import OperationsFeed from "./OperationsFeed";
import DeliveriesCard from "./DeliveriesCard";
import NeedsTable from "./NeedsTable";
import SkladKpis from "./SkladKpis";

interface Props {
  materials: Material[];
  operations: Operation[];
  deliveries: Delivery[];
  needs: Need[];
  openDialog: OpenDialog;
}

export type MaterialLookup = (id: string) => Material | undefined;

export default function SkladTab({ materials, operations, deliveries, needs, openDialog }: Props) {
  const materialById: MaterialLookup = (id) => materials.find((m) => m.id === id);

  return (
    <div className="content">
      <SkladKpis materials={materials} operations={operations} deliveries={deliveries} materialById={materialById} />

      <div className="split-side">
        <MaterialsTable materials={materials} openDialog={openDialog} />
        <OperationsFeed operations={operations} materialById={materialById} />
      </div>

      <div className="grid-2 align-start">
        <DeliveriesCard deliveries={deliveries} materialById={materialById} openDialog={openDialog} />
        <NeedsTable needs={needs} openDialog={openDialog} />
      </div>
    </div>
  );
}
