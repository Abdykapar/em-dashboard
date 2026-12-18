"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CircularProgress } from "@mui/material";
import MainLayout from "@/components/layouts/MainLayout";
import { useSourceList } from "@/hooks/service/useSourceList";
import { useFinanceInfoStore } from "../hooks/FinanceInfoStore";
import { ImageIcon, PlusIcon } from "../shared/icons";
import AddObjectDialog from "./AddObjectDialog";

interface ObjectItem { id: string; name: string; photo?: string }

/** Entry of the section: grid of construction objects, each opens its own page. */
export default function ObjectsListPage() {
  const { data: sources, isLoading } = useSourceList();
  const { localObjects, addLocalObject } = useFinanceInfoStore();
  const [adding, setAdding] = useState(false);

  const objects: ObjectItem[] = [
    ...sources.map((s) => ({ id: s.id, name: s.name, photo: s.photo?.file ?? s.images?.[0]?.file })),
    ...localObjects,
  ];

  return (
    <MainLayout>
      <div className="fi-page">
        <div className="card fi-objects">
          <button className="fi-objects-add" onClick={() => setAdding(true)} aria-label="Добавить объект">
            <PlusIcon />
          </button>

          {isLoading && !objects.length ? (
            <div className="fi-objects-loading"><CircularProgress size={28} /></div>
          ) : !objects.length ? (
            <div className="fi-empty lg">Объектов пока нет. Нажмите «+», чтобы добавить.</div>
          ) : (
            <div className="fi-objects-grid">
              {objects.map((o) => (
                <Link key={o.id} href={`/finance-info/${o.id}`} className="fi-object">
                  <div className="fi-object-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {o.photo ? <img src={o.photo} alt={o.name} /> : <ImageIcon />}
                  </div>
                  <div className="fi-object-name">{o.name}</div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {adding && (
        <AddObjectDialog
          onClose={() => setAdding(false)}
          onSave={(o) => {
            addLocalObject(o);
            setAdding(false);
          }}
        />
      )}
    </MainLayout>
  );
}
