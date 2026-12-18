"use client";

import React from "react";
import Link from "next/link";
import { CircularProgress } from "@mui/material";
import MainLayout from "@/components/layouts/MainLayout";
import { useSourceList } from "@/hooks/service/useSourceList";
import { ImageIcon } from "../shared/icons";

/** Entry of the section: grid of construction objects, each opens its own page. */
export default function ObjectsListPage() {
  const { data: sources, isLoading } = useSourceList();

  const objects = sources.map((s) => ({ id: s.id, name: s.name, photo: s.photo?.file ?? s.images?.[0]?.file }));

  return (
    <MainLayout>
      <div className="fi-page">
        <div className="card fi-objects">
          {isLoading && !objects.length ? (
            <div className="fi-objects-loading"><CircularProgress size={28} /></div>
          ) : !objects.length ? (
            <div className="fi-empty lg">Объектов пока нет.</div>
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
    </MainLayout>
  );
}
