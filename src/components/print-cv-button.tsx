"use client";

import { Printer } from "lucide-react";

export default function PrintCvButton() {
  return <button className="btn secondary cv-print-button" type="button" onClick={() => window.print()}>
    <Printer size={16}/> Print / Save as PDF
  </button>;
}
