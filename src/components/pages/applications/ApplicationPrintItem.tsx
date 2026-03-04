import React from "react";
import { Application } from "./ApplicationItem";

export default function ApplicationPrintItem({
  data,
  printImage,
  director,
}: {
  data: Application;
  printImage: string;
  director: string;
}) {
  return (
    <div
      style={{
        maxWidth: "595px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      <span style={{ fontSize: "24px", textAlign: "center" }}>{data.name}</span>
      <div>
        <span style={{ fontWeight: 500 }}>Описание:</span>
        <p style={{ lineHeight: "140%" }}>{data.description}</p>
      </div>

      <div>
        <span style={{ fontWeight: 500 }}>Количество:</span>
        <p>{data.quantity} штук</p>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
        }}
      >
        <span style={{ fontSize: "24px" }}>Сумма: {data.price}</span>

        <span>{director}</span>

        <div style={{ position: "absolute", right: "10px", top: "30px" }}>
          <img
            src={printImage}
            alt=""
            style={{ height: "56px", maxWidth: "116px" }}
          />
        </div>
      </div>
    </div>
  );
}
