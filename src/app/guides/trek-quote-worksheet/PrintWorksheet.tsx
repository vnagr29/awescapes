"use client";

import shared from "@/components/discovery/Discovery.module.css";

export function PrintWorksheet() {
  return <button type="button" className={shared.primary} onClick={() => window.print()}>Print or save as PDF</button>;
}
