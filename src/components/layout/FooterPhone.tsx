"use client";

import { usePathname } from "next/navigation";
import { BUSINESS } from "@/lib/constants";
import { JAX } from "@/lib/jacksonville";

/** Footer phone: the 904 line on /jacksonville so the page carries one number; the main line everywhere else. */
export function FooterPhone({ className }: { className?: string }) {
  const jax = usePathname() === JAX.path;
  return (
    <a href={jax ? `tel:${JAX.phoneE164}` : `tel:${BUSINESS.phoneLink}`} className={className}>
      {jax ? JAX.phone : BUSINESS.phone}
    </a>
  );
}
