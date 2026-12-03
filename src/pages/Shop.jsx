import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { CATEGORIES, PRODUCTS, TYPES, discount } from "../data/products";
import { useCart } from "../context/CartContext";

const PRICE_RANGES = [
  ["", "Any price"],
  ["0-20000", "Under ₹20,000"],
  ["20000-30000", "₹20,000 – ₹30,000"],
  ["30000-999999", "Above ₹30,000"],
];

const SORTS = {
  "": () => 0,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  discount: (a, b) => discount(b) - discount(a),
};

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const { wish } = useCart();
  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const type = params.get("type") || "";
  const price = params.get("price") || "";
  const sort = params.get("sort") || "";
  const onlyWish = params.get("wishlist") === "1";

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  const list = useMemo(() => {
    const [min, max] = price ? price.split("-").map(Number) : [0, Infinity];
    return PRODUCTS.filter(
      (p) =>
        (!q || `${p.name} ${p.type}`.toLowerCase().includes(q.toLowerCase())) &&
        (!category || p.category === category) &&
        (!type || p.type === type) &&
        (!onlyWish || wish.includes(p.id)) &&
        p.price >= min &&
        p.price < max,
    ).sort(SORTS[sort] || SORTS[""]);
  }, [q, category, type, price, sort, onlyWish, wish]);

  const chip = (active) =>
    `px-4 py-2 rounded-full text-sm font-medium border whitespace-nowrap transition-colors ${
      active
        ? "bg-ink text-white border-ink"
        : "border-neutral-300 bg-white hover:border-ink"
    }`;

  const title = onlyWish
    ? "Your wishlist"
    : category
      ? `${category}'s Watches`
      : type
        ? `${type} Watches`
        : "All Watches";

  return (
    <>
      <section className="bg-ink text-white">
        <div className="container-x py-12">
          <p className="eyebrow">Shop</p>
          <h1 className="text-3xl md:text-4xl font-bold mt-2">{title}</h1>
          <p className="text-neutral-400 text-sm mt-2">
            {list.length} {list.length === 1 ? "watch" : "watches"}
            {q && ` matching "${q}"`}
          </p>
        </div>
      </section>

      <div className="container-x py-8">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            className={chip(!category && !type)}
            onClick={() => setParams({})}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={chip(category === c)}
              onClick={() => set("category", category === c ? "" : c)}
            >
              {c}
            </button>
          ))}
          {TYPES.map((t) => (
            <button
              key={t}
              className={chip(type === t)}
              onClick={() => set("type", type === t ? "" : t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-4 mb-8">
          <select
            className="input !w-auto !rounded-full"
            value={price}
            onChange={(e) => set("price", e.target.value)}
          >
            {PRICE_RANGES.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
          <select
            className="input !w-auto !rounded-full"
            value={sort}
            onChange={(e) => set("sort", e.target.value)}
          >
            <option value="">Sort: Featured</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
            <option value="rating">Top rated</option>
            <option value="discount">Biggest discount</option>
          </select>
          {params.toString() && (
            <button
              className="text-sm underline text-neutral-600"
              onClick={() => setParams({})}
            >
              Clear all
            </button>
          )}
        </div>

        {list.length === 0 ? (
          <div className="py-20 text-center text-neutral-600">
            <p className="font-display text-2xl text-ink">No watches found</p>
            <p className="mt-2">
              {onlyWish
                ? "Tap the heart on a watch to save it here."
                : "Try changing or clearing the filters."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {list.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
