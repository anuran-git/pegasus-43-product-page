"use client";

import { useState } from "react";
import { isSoldOut, type SizeRow } from "@/data/product";

const fmt = (n: number) => String(n);

export default function SizePicker({ sizes }: { sizes: SizeRow[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const picked = sizes.find((s) => s.sku === selected);

  return (
    <div className="sizes">
      <div role="group" aria-label="Select size" className="size-grid" data-testid="size-grid">
        {sizes.map((s) => {
          const soldOut = isSoldOut(s);
          const low = !soldOut && s.stock_status === "low_stock";
          // Spoken name starts with the visible text ("M 3.5 W 5"), so voice
          // control users can say what they see; stock status is added after.
          const status = soldOut ? ", sold out" : low ? `, only ${s.stock_quantity} left` : "";

          return (
            <button
              key={s.sku}
              type="button"
              className="size"
              data-testid="size-button"
              disabled={soldOut}
              aria-pressed={selected === s.sku}
              data-low={low || undefined}
              onClick={() => setSelected(s.sku)}
            >
              <span className="size-m">M {fmt(s.size_us_men)}</span>
              <span className="size-w">W {fmt(s.size_us_women)}</span>
              {status && <span className="sr-only">{status}</span>}
            </button>
          );
        })}
      </div>

      <p className="size-status" aria-live="polite">
        {picked && (
          <>
            {`Selected: ${picked.size_label} (EU ${picked.size_eu})`}
            {picked.stock_status === "low_stock" && (
              <span className="low-note">{` · Only ${picked.stock_quantity} left`}</span>
            )}
          </>
        )}
      </p>

      <ul className="size-key" aria-hidden="true">
        <li>
          <span className="key-swatch key-low" />
          Low stock
        </li>
        <li>
          <span className="key-swatch key-sold" />
          Sold out
        </li>
      </ul>
    </div>
  );
}
