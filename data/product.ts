import stock from "./pegasus-43-stock.json";

export type StockStatus = "in_stock" | "low_stock" | "sold_out";

export type SizeRow = {
  sku: string;
  style_code: string;
  product_name: string;
  colorway: string;
  price: number;
  size_label: string;
  size_us_men: number;
  size_us_women: number;
  size_eu: string;
  display_order: number;
  in_stock: boolean;
  stock_quantity: number;
  stock_status: StockStatus;
  launch_date: string;
};

const rows = stock as SizeRow[];

/** Sizes in the order the file says to show them. */
export const sizes: SizeRow[] = [...rows].sort(
  (a, b) => a.display_order - b.display_order,
);

/** A size can be picked only when it is in stock and has pairs left. */
export const isSoldOut = (s: SizeRow) =>
  !s.in_stock || s.stock_quantity <= 0 || s.stock_status === "sold_out";

const first = sizes[0];

export const product = {
  name: first.product_name,
  styleCode: first.style_code,
  colorway: first.colorway,
  price: first.price,
  launchDate: first.launch_date,
  image: {
    // Product photo, 1280 x 1280. Shown in the fixed 375 x 300 photo box.
    // Base path is set for the GitHub Pages build; empty everywhere else.
    src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/pegasus-43.jpeg`,
    alt: `${first.product_name} running shoe in ${first.colorway}`,
  },
};

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    // $140, not $140.00; keeps cents when there are any.
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);

/*
 * The stock file has no reviews or product copy. Fill these in from your
 * own source; the page shows an empty state until you do.
 */
export type Review = { author: string; rating: number; title: string; body: string };

export const reviews: Review[] = [];

export type TechSection = { heading: string; body: string };

export const techCopy: TechSection[] = [];
