"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";

export default function FaqList() {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-chip">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span className="text-base font-semibold">{item.q}</span>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-chip text-lg leading-none">
                {isOpen ? "–" : "+"}
              </span>
            </button>
            {isOpen ? <p className="px-5 pb-5 text-sm leading-6 text-muted">{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
