import { IconStar } from "./icons";

export function RatingStars({
  rating,
  reviews,
  size = "sm",
}: {
  rating: number;
  reviews: number;
  size?: "sm" | "md";
}) {
  const full = Math.round(rating);
  const sizeClass = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5 text-terracotta" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <IconStar key={i} filled={i < full} className={sizeClass} />
        ))}
      </div>
      <span className={`text-muted ${size === "md" ? "text-sm" : "text-xs"}`}>
        {rating.toFixed(1)} · {reviews} opiniones
      </span>
    </div>
  );
}
