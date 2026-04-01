import React from "react";

type ProductCardProps = {
  image: string;
  name: string;
  price: string;
  rating: number;
  reviews: number;
};

const formatReviews = (num: number) => num >= 1000 ? `${(num / 1000).toFixed(1)}k` : num.toString();

function StarRow({ rating }: { rating: number }) {
  const filled = Math.min(5, Math.max(0, Math.floor(rating)));
  return (
    <div className="flex items-center gap-1" aria-label={`Rating ${rating}`}>
      {Array.from({ length: 5 }).map((_, idx) => {
        const isFilled = idx < filled;
        return (
          <span
            key={idx}
            className={isFilled ? "text-yellow-400" : "text-zinc-600"}
            aria-hidden="true"
          >
            ★
          </span>
        );
      })}
    </div>
  );
}

export default function ProductCard(props: ProductCardProps) {
  return (
    <article className="group rounded-xl border border-zinc-800 bg-zinc-900 transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={props.image}
          alt={props.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <h3 className="text-base font-semibold text-white">{props.name}</h3>
        <div className="mt-2 text-sm text-blue-400">{props.price}</div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <StarRow rating={props.rating} />
          <div className="text-right text-xs text-zinc-400">
            <div>{formatReviews(props.reviews)} reviews</div>
          </div>
        </div>
      </div>
    </article>
  );
}
