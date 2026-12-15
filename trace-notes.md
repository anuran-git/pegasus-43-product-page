# Trace notes: Pegasus 43 page

Notes from checking whether anything moves the size grid (`data-testid="size-grid"`) while the page loads on a slow phone. Recorded 14–15 Dec 2026.

## Result

| | Grid position | Grid height | Grid moved | Layout shifts | CLS | Largest paint |
|---|---|---|---|---|---|---|
| Before changes | 348 px from top, 16 px from left | 356 px* | **0 px** | none | 0.00 | 2,742 ms |
| After changes | 348 px from top, 16 px from left | 356 px* | **0 px** | none | 0.00 | ~2,000 ms |
| After launch (live URL) | 348 px from top, 16 px from left | 356 px | **0 px** | none | 0.00 | 1,388 ms |
| After real photo (live URL) | 348 px from top, 16 px from left | 356 px | **0 px** | none | 0.00 | 1,688 ms |

\* Not recorded in those runs. Worked out from the layout, which was the same in every version: 26 sizes in 4 columns make 7 rows, and 7 × 44 px + 6 × 8 px gaps = 356 px. The live URL heights were measured.

With the real photo, the Lighthouse Performance score stayed at 100 (one first, uncached run scored 99), and largest paint rose: 1,388 → 1,688 ms in the throttled load above, and 1.4 → 1.5 s in Lighthouse ([report](public/lighthouse/report-real-photo.html)).

**Nothing moved the grid, before or after.** It first appears at about 1.2 s, just before first paint, and stays in the same place until the page is fully loaded (about 13 s) and after.

Why it already held still:
- The photo sits in a fixed 300 px box, so the image arriving late can't push anything down.
- The name and price row is a fixed 48 px. 300 + 48 = 348 px, where the grid starts.
- The page uses only system fonts, so no web font loads late and changes text size.
- The selected-size line under the grid always keeps 20 px of space.
- Everything else (colorway, reviews, details) sits below the grid.

## How it was measured

- **Server:** Next.js dev server (`npm run dev`) at http://localhost:3000. This is not a production build, so the timings are slower than a real deployment would be.
- **Phone:** 375 × 812 CSS px viewport, 3x pixel density, mobile and touch on.
- **Throttling:**
  - Network: the "Slow 4G" preset in Chrome DevTools MCP.
  - CPU: 4x slowdown.
- **Load:** cold, with the cache bypassed.

Each run used two checks:

1. **A Chrome performance trace.** It gives CLS, layout-shift events and load insights.
2. **A second throttled load with a script injected before the page's own code.** The script:
   - logged the grid's top, left and height on every animation frame, from first frame to about 22–25 s
   - recorded every `layout-shift` entry and its source elements

   This catches movement too small to count toward CLS.

### Caveats

- **Network speed:** the DevTools MCP only offers presets, so the requested 150 ms round trip and 1638.4 Kbps couldn't be set exactly. Chrome's "Slow 4G" preset is probably slower (about 560 ms and 1.44 Mbps). A slower network only delays things, so it shouldn't hide a shift, but the timings aren't from the exact settings.
- **Performance score:** not measured. `performance_score_min` in `speed-budget.json` is a Lighthouse score, and no Lighthouse run was done.
- **Missing test id:** before the changes, the page had no `data-testid="size-grid"`. The first run measured `div.size-grid` instead. It is the same element.
- **404:** the page logs one 404, probably the missing favicon. It doesn't affect layout.

## Requests and what changed

### 1. Open the project

> /Users/anuranmukherjee/zero, then /Users/anuranmukherjee/desktop/zero

The first path didn't exist. The second held the stock list JSON and the `pegasus-43-page` Next.js app (one commit, no uncommitted changes).

**Changed:** nothing.

### 2. Record a baseline trace (no code changes)

> Start the dev server, record a Slow 4G phone trace (375 × 812, 3x, mobile, 150 ms / 1638.4 Kbps, 4x CPU), and report each element that moves the size grid, by how many px, and when.

- Started the dev server and recorded the trace and the frame-by-frame check.
- Found that the grid moves 0 px and that there are no layout shifts.
- Reported that `data-testid="size-grid"` didn't exist.
- Reported that the network preset may not match the requested speed.

**Changed:** nothing.

### 3. Fix what moves the grid, add a speed budget, trace again

> Fix the main photo (reserved space, early load with priority) and the price font (preload, size-matched fallback, fixed price height). Keep the five test ids from "Web Platform Slow 4G Mobile Check Profile". Create `speed-budget.json`. Trace again.

Two parts of this didn't match the page, so I asked about them first:

- **The test ids:** the check profile couldn't be found locally, in Google Drive or in artifacts. The answer was to guess the four names besides `size-grid`.
- **The font:** the page loads no web font. The answer was to keep the system font and only fix the price height.

**Changed:**

- `app/page.tsx`
  - Photo: added `fetchPriority="high"`. The trace showed that `priority` alone still left the photo at Low download priority. Now it starts downloading at about 0.6 s and the trace's photo-loading warning is gone. Largest paint went from 2.7 s to about 2.0 s.
  - Added `data-testid="product-photo"` to the photo box.
  - Added `data-testid="product-title"` to the name and price row.
  - Added `data-testid="product-price"` to the price.
- `components/SizePicker.tsx`: added `data-testid="size-grid"` to the grid and `data-testid="size-button"` to each size button.
- `app/globals.css`: the price is fixed at 24 px tall (`height` and `line-height`) and doesn't shrink (`flex: none`).
- `speed-budget.json` (new):

  ```json
  {
    "performance_score_min": 90,
    "size_grid_shift_px_max": 0,
    "size_button_min_px": 44
  }
  ```

**Trace after the changes:**
- The grid moves 0 px and there are no layout shifts.
- All five test ids are on the page: one each for the photo, title, price and grid, and 26 size buttons.
- The smallest size button is 79.75 × 44 px.

### 4. Write these notes

> Write the trace findings and prompt notes to `trace-notes.md` at the repo root.

**Changed:** added this file.

### 5. Launch on Vercel and run Lighthouse

> Based on Pegasus Size and Stock Snapshot, 8 December 2026, deploy to Vercel through GitHub and then run Lighthouse on the live URL. Sold-out sizes should be greyed out and disabled. Low-stock sizes should be highlighted.

**What changed:**

- Live URL: https://pegasus-43-product-page-ic97.vercel.app/
- Mobile Lighthouse scores from the live URL:
  - Performance: 100
  - Accessibility: 100
  - Best practices: 100
  - SEO: 100

## Open items

- Replace the four guessed test ids (`product-photo`, `product-title`, `product-price`, `size-button`) with the names from "Web Platform Slow 4G Mobile Check Profile" once you have it.
- To match 150 ms / 1638.4 Kbps exactly, use Lighthouse's own mobile throttling or set custom network conditions in DevTools.
