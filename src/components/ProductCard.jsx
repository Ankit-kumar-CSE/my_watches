import { Link } from "react-router-dom";
import { discount, fmt } from "../data/products";
import { useCart } from "../context/CartContext";
import Icon from "./Icon";
import Stars from "./Stars";

export default function ProductCard({ p }) {
  const { add, wish, toggleWish } = useCart();
  const liked = wish.includes(p.id);
  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-neutral-200 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-gold/50">
      <div className="relative bg-cream">
        <Link
          to={`/product/${p.slug}`}
          className="block aspect-square overflow-hidden"
        >
          <img
            src={p.img}
            alt={p.name}
            loading="lazy"
            className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        <span className="absolute top-3 left-3 bg-ink text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
          {discount(p)}% OFF
        </span>
        <button
          onClick={() => toggleWish(p.id)}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-white shadow flex items-center justify-center transition-colors ${
            liked ? "text-red-500" : "text-neutral-500 hover:text-red-500"
          }`}
        >
          <Icon name="heart" size={18} fill={liked} />
        </button>
        <button
          onClick={() => add(p.id)}
          className="absolute inset-x-3 bottom-3 btn-dark !py-2.5 translate-y-[140%] group-hover:translate-y-0 transition-transform duration-300 max-md:hidden"
        >
          <Icon name="bag" size={16} /> Quick add
        </button>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-[11px] uppercase tracking-widest text-gold font-semibold">
          {p.type}
        </p>
        <Link
          to={`/product/${p.slug}`}
          className="font-semibold leading-snug mt-1 hover:text-gold-dark"
        >
          {p.name}
        </Link>
        <div className="mt-1.5">
          <Stars value={p.rating} reviews={p.reviews} />
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold">{fmt(p.price)}</span>
          <span className="text-sm text-neutral-400 line-through">
            {fmt(p.mrp)}
          </span>
        </div>
        <button
          onClick={() => add(p.id)}
          className="btn-light !py-2.5 mt-3 md:hidden"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
