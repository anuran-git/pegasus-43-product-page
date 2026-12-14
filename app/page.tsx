import Image from "next/image";
import SizePicker from "@/components/SizePicker";
import { formatPrice, product, reviews, sizes, techCopy } from "@/data/product";

export default function Page() {
  return (
    <main className="page">
      {/* 1. Photo: fixed 375 x 300 box, so nothing below moves when the image loads late. */}
      <div className="photo" data-testid="product-photo">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          priority
          fetchPriority="high"
          sizes="375px"
          className="photo-img"
        />
      </div>

      {/* 2. Name and price: 48 px. */}
      <header className="title-row" data-testid="product-title">
        <h1 className="name">{product.name}</h1>
        <p className="price" data-testid="product-price">{formatPrice(product.price)}</p>
      </header>

      {/* 3. Sizes: first row of 44 px buttons ends at 392 px. */}
      <SizePicker sizes={sizes} />

      <p className="colorway">
        {product.colorway} · Style {product.styleCode}
      </p>

      {/* 4. Reviews */}
      <section className="section" aria-labelledby="reviews-heading">
        <h2 id="reviews-heading">Reviews</h2>
        {reviews.length === 0 ? (
          <p className="muted">No reviews yet.</p>
        ) : (
          <ul className="reviews">
            {reviews.slice(0, 3).map((r, i) => (
              <li key={i}>
                <p className="stars" aria-label={`${r.rating} out of 5 stars`}>
                  {"★".repeat(r.rating)}
                  {"☆".repeat(5 - r.rating)}
                </p>
                <p className="review-title">{r.title}</p>
                <p>{r.body}</p>
                <p className="muted">{r.author}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 5. Tech copy */}
      <section className="section" aria-labelledby="tech-heading">
        <h2 id="tech-heading">Details</h2>
        {techCopy.length === 0 ? (
          <p className="muted">Product details coming soon.</p>
        ) : (
          techCopy.map((t) => (
            <details key={t.heading} className="tech">
              <summary>{t.heading}</summary>
              <p>{t.body}</p>
            </details>
          ))
        )}
      </section>
    </main>
  );
}
