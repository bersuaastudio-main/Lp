"use client";

import { useSyncExternalStore } from "react";

/* Status voucher per paket, dibagi antara kartu harga (Harga.tsx) dan form leads
 * (LeadForm.tsx). Sengaja tanpa penyimpanan: setiap kunjungan mulai dari harga
 * normal, dan nilai awal di server sama dengan di browser (tidak ada beda hidrasi). */
let active: ReadonlySet<string> = new Set();
const subs = new Set<() => void>();

export function setVoucher(paket: string, next: boolean) {
  if (active.has(paket) === next) return;
  const copy = new Set(active);
  if (next) copy.add(paket);
  else copy.delete(paket);
  active = copy;
  subs.forEach((f) => f());
}

export function useVoucher(paket: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => active.has(paket),
    () => false
  );
}
