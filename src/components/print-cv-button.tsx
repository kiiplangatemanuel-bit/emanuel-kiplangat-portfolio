"use client";

import { Printer } from "lucide-react";
import { track } from "@vercel/analytics";

export default function PrintCvButton() {
  return <button className="btn secondary cv-print-button" type="button" onClick={() => { track("CV Print Requested"); window.print(); }}>
    <Printer size={16}/> Print / Save as PDF
  </button>;
}
