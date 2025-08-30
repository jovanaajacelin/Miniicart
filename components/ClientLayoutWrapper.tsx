"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Header from "@/components/header";

export default function ClientLayoutWrapper({ children }: { children: ReactNode }) {
  
  return (
    <>
      <Header />
      {children}
    </>
  );
}








