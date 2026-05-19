import { useId } from "react";

export interface ProductCardProps {
  /** Stable product identifier passed to `onAddToCart`. */
  id: string;
  title: string;
  description: string;
  /** Price in major currency units (e.g. dollars). */
  price: number;
  /** ISO 4217 currency code; defaults to USD. */
  currency?: string;
  imageUrl: string;
  /** Describe the product for screen readers; falls back to the title. */
  imageAlt?: string;
  /** Average rating from 0 up to `maxRating`. */
  rating: number;
  maxRating?: number;
  onAddToCart?: (productId: string) => void;
  /** Optional label override for the primary action. */
  addToCartLabel?: string;
  className?: string;
}

function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  }).format(amount);
}

function StarRating({
  rating,
  maxRating,
}: {
  rating: number;
  maxRating: number;
}) {
  const clamped = Math.min(Math.max(rating, 0), maxRating);
  const fullStars = Math.round(clamped);
  const ratingLabel =
    Number.isInteger(clamped) || clamped === 0
      ? String(clamped)
      : clamped.toFixed(1);
  const label = `Average rating ${ratingLabel} out of ${maxRating} stars`;

  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={label}
    >
      {Array.from({ length: maxRating }, (_, index) => {
        const starValue = index + 1;
        const filled = starValue <= fullStars;

        return (
          <span
            key={starValue}
            className={`h-5 w-5 shrink-0 transition-colors duration-200 motion-reduce:transition-none ${
              filled ? "text-amber-400" : "text-slate-200"
            }`}
            aria-hidden
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}

export function ProductCard({
  id,
  title,
  description,
  price,
  currency = "USD",
  imageUrl,
  imageAlt,
  rating,
  maxRating = 5,
  onAddToCart,
  addToCartLabel = "Add to Cart",
  className = "",
}: ProductCardProps) {
  const titleId = useId();
  const descId = useId();
  const priceText = formatPrice(price, currency);
  const alt = imageAlt?.trim() || title;

  return (
    <article
      className={`group flex max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 ease-out motion-reduce:transition-none hover:shadow-lg focus-within:shadow-lg focus-within:ring-2 focus-within:ring-sky-500 focus-within:ring-offset-2 focus-within:ring-offset-slate-50 ${className}`}
      aria-labelledby={titleId}
      aria-describedby={descId}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={imageUrl}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 ease-out will-change-transform motion-reduce:transition-none group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-900/10 to-transparent opacity-0 transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100 motion-reduce:group-hover:opacity-0"
          aria-hidden
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2
            id={titleId}
            className="text-lg font-semibold leading-snug text-slate-900 sm:text-xl"
          >
            {title}
          </h2>
          <p
            className="text-lg font-bold tabular-nums text-slate-900 sm:text-xl"
            aria-label={`Price: ${priceText}`}
          >
            {priceText}
          </p>
        </div>

        <StarRating rating={rating} maxRating={maxRating} />

        <p
          id={descId}
          className="line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base"
        >
          {description}
        </p>

        <button
          type="button"
          className="mt-1 inline-flex w-full items-center justify-center rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 ease-out hover:bg-sky-700 active:bg-sky-800 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          onClick={() => onAddToCart?.(id)}
          aria-label={`${addToCartLabel}: ${title}`}
        >
          {addToCartLabel}
        </button>
      </div>
    </article>
  );
}
