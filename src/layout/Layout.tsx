"use client";
import Navigation from "../components/navigation/Navigation";
import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <div>
        <Navigation />
        <main className="flex-1 p-4">{children}</main>
      </div>
    </>
  );
}
