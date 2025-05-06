import React from "react";
import Sidebar from "../Sidebar";
import Header from "../header/Header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='main-layout'>
      <Sidebar />
      <Header />
      <div className='main-layout__content'>{children}</div>
    </div>
  );
}
