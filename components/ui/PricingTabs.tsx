"use client";

import { useState } from "react";

type Pkg = { name: string; price: string; note: string; fit: string; points: string[]; payment: string; featured: boolean };
type Care = { name: string; price: string; points: string[] };
type AddOn = { name: string; price: string };
export type Sheet = {
  id: string;
  label: string;
  packages: Pkg[];
  careTitle: string;
  careIntro: string;
  care: Care[];
  careNotes: string[];
  addOns: AddOn[];
};

/** Websites and online stores, one tab each. Switching is instant: no animation. */
export function PricingTabs({ sheets, paymentNote }: { sheets: Sheet[]; paymentNote: string }) {
  const [active, setActive] = useState(sheets[0].id);

  return (
    <div className="mt-12">
      <div role="tablist" aria-label="Pricing" className="inline-flex rounded-full border border-line bg-surface/70 p-1">
        {sheets.map((s) => (
          <button
            key={s.id}
            id={`tab-${s.id}`}
            role="tab"
            type="button"
            aria-selected={active === s.id}
            aria-controls={`panel-${s.id}`}
            onClick={() => setActive(s.id)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold sm:px-6 ${active === s.id ? "bg-clay-deep text-white" : "text-fog hover:bg-black/5"}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {sheets.map((s) => (
        <div key={s.id} id={`panel-${s.id}`} role="tabpanel" aria-labelledby={`tab-${s.id}`} hidden={active !== s.id}>
          <ul className="mt-10 grid items-stretch gap-4 lg:grid-cols-3">
            {s.packages.map((p) => (
              <li
                key={p.name}
                className={`relative flex flex-col rounded-3xl border p-7 sm:p-8 ${p.featured ? "adobe border-transparent shadow-[0_30px_60px_-30px_rgb(80_40_20/0.6)]" : "border-line bg-surface/70"}`}
              >
                <h3 className="font-display text-2xl font-bold tracking-[-0.01em]">{p.name}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${p.featured ? "text-white/90" : "text-mist"}`}>{p.fit}</p>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-[2.6rem] font-bold leading-none tracking-[-0.02em]">{p.price}</span>
                  <span className={`text-sm ${p.featured ? "text-white/85" : "text-mist"}`}>{p.note}</span>
                </p>
                <ul className="mt-6 grid gap-2.5 text-[15px]">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className={p.featured ? "text-white" : "text-[#4a5f3f]"}>✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <p className={`border-t pt-5 text-sm ${p.featured ? "border-white/25 text-white/90" : "border-line text-mist"}`}>Payment: {p.payment}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-mist">{paymentNote}</p>

          <div className="mt-16">
            <h3 className="font-display text-3xl font-bold tracking-[-0.02em]">{s.careTitle}</h3>
            <p className="mt-3 max-w-2xl text-mist">{s.careIntro}</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {s.care.map((c) => (
                <li key={c.name} className="rounded-3xl border border-line bg-surface/70 p-7">
                  <h4 className="font-display text-xl font-bold">{c.name}</h4>
                  <p className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold tracking-[-0.02em]">{c.price}</span>
                    <span className="text-sm text-mist">per month</span>
                  </p>
                  <ul className="mt-5 grid gap-2 text-[15px]">
                    {c.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span aria-hidden className="text-[#4a5f3f]">✓</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <ul className="mt-5 grid max-w-3xl gap-1.5 text-sm text-mist">
              {s.careNotes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h3 className="font-display text-3xl font-bold tracking-[-0.02em]">Add-ons</h3>
              <p className="mt-3 text-mist">Add any of these to a package.</p>
            </div>
            <dl className="divide-y divide-line border-y border-line">
              {s.addOns.map((a) => (
                <div key={a.name} className="flex items-baseline justify-between gap-6 py-4">
                  <dt>{a.name}</dt>
                  <dd className="shrink-0 text-right font-semibold">{a.price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ))}
    </div>
  );
}
