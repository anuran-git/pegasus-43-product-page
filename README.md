**Live site:** https://pegasus-43-product-page-ic97.vercel.app/

**Lighthouse (mobile, 15 Dec 2026):** Performance 100 · Accessibility 100 · Best practices 100 · SEO 100 · [Full report](https://anuran-git.github.io/pegasus-43-product-page/lighthouse/report.html) ([HTML](public/lighthouse/report.html), [JSON](public/lighthouse/report.json))

# Pegasus 43 product page

A 375 px phone product page for the Pegasus 43 (Black/White-Volt), built with Next.js. Sizes and stock come from `data/pegasus-43-stock.json`.

## Layout

Top to bottom: Photo → Name and price → Sizes → Reviews → Details.

| Block | Height | Ends at |
|---|---|---|
| Photo (fixed box, so nothing jumps when it loads) | 300 px | 300 px |
| Name and price | 48 px | 348 px |
| First row of size buttons | 44 px | 392 px |

- Sizes: 4 columns, 44 px buttons, 8 px gaps, in `display_order`.
- Sold-out sizes are greyed out, struck through and disabled.
- Low-stock sizes show a small red dot.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 with your browser at phone width (375 px).

## Files

- `app/page.tsx`: the page.
- `components/SizePicker.tsx`: the size grid.
- `app/globals.css`: styles and the 300 / 48 / 44 px layout sizes.
- `data/pegasus-43-stock.json`: the size and stock list.
- `data/product.ts`: product info, plus empty `reviews` and `techCopy` lists to fill in.
- `public/pegasus-43.svg`: placeholder photo. Replace it with the real product image and update `image.src` in `data/product.ts`.
