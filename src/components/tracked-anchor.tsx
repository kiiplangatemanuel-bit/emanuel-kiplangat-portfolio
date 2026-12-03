"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { track } from "@vercel/analytics";

type TrackedAnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> & {
  href: string;
  eventName: string;
  eventProperties?: Record<string, string | number | boolean | null>;
  children: ReactNode;
};

export default function TrackedAnchor({ href, eventName, eventProperties, children, ...props }: TrackedAnchorProps) {
  function handleClick(_event: MouseEvent<HTMLAnchorElement>) {
    try {
      track(eventName, eventProperties);
    } catch {
      // Analytics must never interrupt navigation or the requested contact action.
    }
  }

  return <a href={href} onClick={handleClick} {...props}>{children}</a>;
}
