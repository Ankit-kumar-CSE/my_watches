import Icon from "./Icon";

export default function Stars({ value, reviews, size = 14 }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
      <span className="flex text-gold">
        {[1, 2, 3, 4, 5].map((i) => (
          <Icon key={i} name="star" size={size} fill={i <= Math.round(value)} />
        ))}
      </span>
      <span className="font-medium text-ink">{value.toFixed(1)}</span>
      {reviews !== undefined && <span>({reviews})</span>}
    </span>
  );
}
