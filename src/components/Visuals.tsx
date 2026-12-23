"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, ChefHat, Clock, CreditCard, LayoutGrid, Receipt, Utensils } from "lucide-react";

/** Drawn diagram of the café POS order flow (no screenshots available yet). */
export function PosVisual({ large = false }: { large?: boolean }) {
  const reduce = useReducedMotion();
  const steps = [
    { icon: LayoutGrid, label: "Pick table", sub: "T4 · 3 guests" },
    { icon: Utensils, label: "Build order", sub: "2 × latte, 1 × croissant" },
    { icon: Receipt, label: "Send KOT", sub: "Food & drinks split" },
    { icon: ChefHat, label: "Kitchen", sub: "Ticket printed" },
    { icon: CreditCard, label: "Pay", sub: "Pine Labs terminal" },
  ];
  return (
    <div className={`relative flex h-full w-full flex-col justify-center bg-deep ${large ? "p-4 lg:p-8" : "p-4 lg:p-5"}`}>
      <ol className={`grid gap-2 ${large ? "grid-cols-5" : "grid-cols-5"}`}>
        {steps.map((s, i) => (
          <motion.li
            key={s.label}
            initial={{ opacity: 0.35 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: reduce ? 0 : i * 0.15, duration: reduce ? 0 : 0.3 }}
            className="relative flex flex-col items-center text-center"
          >
            <span className="mb-2 grid h-9 w-9 place-items-center rounded-xl border border-build/40 bg-build/10 text-build">
              <s.icon size={18} aria-hidden />
            </span>
            <span className="text-[11px] font-medium leading-tight lg:text-[13px]">{s.label}</span>
            {large && <span className="mt-1 hidden text-xs leading-tight text-mute lg:block">{s.sub}</span>}
            {i < steps.length - 1 && (
              <motion.span
                className="absolute left-[calc(50%+22px)] top-[18px] h-px w-[calc(100%-36px)] origin-left bg-build/50"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.35 }}
                aria-hidden
              />
            )}
          </motion.li>
        ))}
      </ol>
      <div className={`mt-3 grid grid-cols-3 gap-2 lg:mt-5 ${large ? "text-xs lg:text-base" : "text-xs"}`}>
        {[
          ["Inventory", "Stock, units, reorder"],
          ["Dashboard", "Sales & P&L"],
          ["Menu", "Items & recipes"],
        ].map(([t, d]) => (
          <div key={t} className="rounded-lg border border-line bg-panel/60 px-2 py-1.5 lg:px-3 lg:py-2">
            <p className="font-medium">{t}</p>
            <p className="text-mute">{d}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-mute lg:mt-3">Diagram of the system, not a screenshot</p>
    </div>
  );
}

const sources = [
  { name: "Google Search", leads: 46, color: "#5CE1C6" },
  { name: "Meta (Instagram)", leads: 31, color: "#FFB86B" },
  { name: "Meta (Facebook)", leads: 14, color: "#FFB86B" },
  { name: "Organic / SEO", leads: 9, color: "#7AA2FF" },
];
const week = [28, 33, 31, 39, 42, 38, 44];

/** Illustrative campaign dashboard. Real client data stays private. */
export function CampaignVisual({ large = false }: { large?: boolean }) {
  const reduce = useReducedMotion();
  const max = Math.max(...week);
  return (
    <div className={`flex h-full w-full flex-col bg-deep ${large ? "p-4 lg:p-8" : "p-4 lg:p-5"}`}>
      <div className="flex items-baseline justify-between">
        <p className="font-medium">Campaign overview</p>
        <p className="text-xs text-mute">illustrative data</p>
      </div>
      <dl className="mt-2 grid grid-cols-4 gap-1.5 text-sm lg:mt-4 lg:gap-2">
        {[
          ["Leads / day", "~40"],
          ["CTR", "4.2%"],
          ["CPL", "₹68"],
          ["Views", "20k+"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-panel/70 px-1.5 py-1 lg:px-2.5 lg:py-2">
            <dt className="whitespace-nowrap text-[10px] text-mute lg:text-xs">{k}</dt>
            <dd className="font-display text-sm font-semibold lg:text-lg">{v}</dd>
          </div>
        ))}
      </dl>
      <div className={`mt-3 grid flex-1 gap-3 lg:mt-4 lg:gap-5 ${large ? "grid-cols-2" : "grid-cols-2"}`}>
        <div>
          <p className="mb-2 text-xs text-mute">Leads by day</p>
          <div className="flex h-[60px] items-end lg:h-[88px] gap-1.5" role="img" aria-label="Bar chart of leads per day over a week, between 28 and 44">
            {week.map((v, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t bg-measure/80"
                initial={{ height: 0 }}
                whileInView={{ height: `${(v / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : i * 0.05 }}
              />
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-mute">
            <span>Mon</span>
            <span>Sun</span>
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs text-mute">Lead share by source</p>
          <ul className="space-y-0.5 lg:space-y-1.5">
            {sources.map((s) => (
              <li key={s.name} className="text-[10px] lg:text-xs">
                <div className="mb-0.5 flex justify-between">
                  <span>{s.name}</span>
                  <span className="text-mute">{s.leads}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-line/60">
                  <motion.div
                    className="h-1.5 rounded-full"
                    style={{ background: s.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.leads * 2}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: reduce ? 0 : 0.6 }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const flats = [
  { flat: "A-101", paid: true },
  { flat: "A-102", paid: true },
  { flat: "A-103", paid: false },
  { flat: "B-201", paid: true },
];

/** Illustration of the society app with made-up flats. Real resident data stays private. */
export function SocietyVisual({ large = false }: { large?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className={`flex h-full w-full flex-col justify-center bg-deep ${large ? "p-4 lg:p-8" : "p-4 lg:p-6"}`}>
      <div className="grid grid-cols-2 gap-3 lg:gap-5">
        <div className="flex flex-col justify-between rounded-2xl border border-build/40 bg-build/10 p-3 lg:p-5">
          <div>
            <p className="text-[11px] text-mute lg:text-sm">Flat A-103 · this month</p>
            <p className="mt-1 font-display text-2xl font-bold lg:text-4xl">₹1,500</p>
            <p className="mt-1 text-[11px] text-mute lg:text-sm">Pay by the 10th</p>
          </div>
          <p className="mt-3 rounded-lg bg-build py-1.5 text-center text-xs font-medium text-ink lg:text-sm">Pay now</p>
        </div>
        <div>
          <div className="mb-2 flex justify-between text-[11px] lg:text-sm">
            <span className="font-medium">Collection</span>
            <span className="text-mute">3 of 4 paid</span>
          </div>
          <div className="h-1.5 rounded-full bg-line/60">
            <motion.div
              className="h-1.5 rounded-full bg-measure"
              initial={{ width: 0 }}
              whileInView={{ width: "75%" }}
              viewport={{ once: true }}
              transition={{ duration: reduce ? 0 : 0.9, ease: "easeOut" }}
            />
          </div>
          <ul className="mt-2 space-y-1 lg:mt-3 lg:space-y-1.5">
            {flats.map((f, i) => (
              <motion.li
                key={f.flat}
                className="flex items-center justify-between rounded-lg border border-line bg-panel/60 px-2 py-1 text-[11px] lg:px-3 lg:py-1.5 lg:text-sm"
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.2 + i * 0.1 }}
              >
                <span>{f.flat}</span>
                <span className={`inline-flex items-center gap-1 ${f.paid ? "text-measure" : "text-grow"}`}>
                  {f.paid ? <Check size={12} aria-hidden /> : <Clock size={12} aria-hidden />}
                  {f.paid ? "Paid" : "Unpaid"}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-2 text-xs text-mute lg:mt-3">Illustration with sample data, not a screenshot</p>
    </div>
  );
}
