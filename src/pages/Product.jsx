import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Icon from "../components/Icon";
import Stars from "../components/Stars";
import { PRODUCTS, discount, fmt } from "../data/products";
import { useCart } from "../context/CartContext";

const TABS = ["Description", "Specifications", "Delivery & returns"];

export default function Product() {
  const { slug } = useParams();
  const p = PRODUCTS.find((x) => x.slug === slug);
  const { add, wish, toggleWish } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState(TABS[0]);
  const [pin, setPin] = useState("");
  const [pinMsg, setPinMsg] = useState(null);

  if (!p)
    return (
      <div className="container-x py-24 text-center">
        <p className="font-display text-2xl">Watch not found</p>
        <Link to="/shop" className="btn-dark mt-6">
          Back to shop
        </Link>
      </div>
    );

  const related = PRODUCTS.filter(
    (x) => x.id !== p.id && (x.type === p.type || x.category === p.category),
  ).slice(0, 4);
  const liked = wish.includes(p.id);
  const check = () =>
    setPinMsg(
      /^[1-9][0-9]{5}$/.test(pin)
        ? {
            ok: true,
            text: `Delivery to ${pin} in 2–4 working days. Free shipping.`,
          }
        : { ok: false, text: "Please enter a valid 6-digit pincode." },
    );
  const whatsapp = `https://wa.me/919999999999?text=${encodeURIComponent(`Hi, I'm interested in the ${p.name}.`)}`;

  return (
    <div className="container-x py-8 pb-28 md:pb-8">
      <p className="text-sm text-neutral-500 mb-6">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/shop" className="hover:text-ink">
          Watches
        </Link>{" "}
        / <span className="text-ink">{p.name}</span>
      </p>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        <div className="relative bg-cream rounded-3xl aspect-square flex items-center justify-center md:sticky md:top-24 md:self-start">
          <img
            src={p.img}
            alt={p.name}
            className="w-full h-full object-contain p-6"
          />
          <span className="absolute top-4 left-4 bg-ink text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            {discount(p)}% OFF
          </span>
          <button
            onClick={() => toggleWish(p.id)}
            aria-label="Toggle wishlist"
            className={`absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow flex items-center justify-center ${liked ? "text-red-500" : "text-neutral-500"}`}
          >
            <Icon name="heart" fill={liked} />
          </button>
        </div>

        <div>
          <p className="eyebrow">
            {p.type} · {p.category}
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mt-2 leading-tight">
            {p.name}
          </h1>
          <div className="mt-3">
            <Stars
              value={p.rating}
              reviews={`${p.reviews} reviews`}
              size={16}
            />
          </div>

          <div className="mt-6 flex items-baseline gap-3 flex-wrap">
            <span className="text-3xl font-bold">{fmt(p.price)}</span>
            <span className="text-lg text-neutral-400 line-through">
              {fmt(p.mrp)}
            </span>
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded-full">
              Save {fmt(p.mrp - p.price)}
            </span>
          </div>
          <p className="text-xs text-neutral-500 mt-1">
            Inclusive of all taxes · Free shipping
          </p>

          <p className="mt-5 text-neutral-700 leading-relaxed">{p.desc}</p>
          <p
            className={`mt-4 text-sm font-semibold flex items-center gap-1.5 ${p.stock < 5 ? "text-red-600" : "text-green-700"}`}
          >
            <span className="w-2 h-2 rounded-full bg-current" />
            {p.stock < 5
              ? `Only ${p.stock} left in stock`
              : "In stock, ships in 24 hours"}
          </p>

          <div className="mt-6 hidden md:flex items-center gap-3">
            <div className="flex items-center border border-neutral-300 rounded-full">
              <button
                className="w-11 h-12"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease"
              >
                −
              </button>
              <span className="w-6 text-center font-medium">{qty}</span>
              <button
                className="w-11 h-12"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                aria-label="Increase"
              >
                +
              </button>
            </div>
            <button
              onClick={() => add(p.id, qty)}
              className="btn-light flex-1 !py-3.5"
            >
              Add to cart
            </button>
          </div>
          <button
            className="btn-gold w-full mt-3 !py-3.5 hidden md:inline-flex"
            onClick={() => {
              add(p.id, qty);
              navigate("/checkout");
            }}
          >
            Buy now
          </button>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 text-sm text-center block underline text-neutral-600 hover:text-ink"
          >
            Questions? Chat with us on WhatsApp
          </a>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
            {[
              ["truck", "Free delivery"],
              ["refresh", "7-day returns"],
              ["shield", "2-year warranty"],
            ].map(([i, t]) => (
              <div
                key={t}
                className="rounded-xl bg-cream py-3 flex flex-col items-center gap-1.5 text-neutral-700"
              >
                <Icon name={i} className="text-gold-dark" /> {t}
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-neutral-200 p-4">
            <p className="text-sm font-semibold mb-2">Check delivery</p>
            <div className="flex gap-2">
              <input
                className="input"
                placeholder="Enter pincode"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                onKeyDown={(e) => e.key === "Enter" && check()}
              />
              <button className="btn-dark !px-5" onClick={check}>
                Check
              </button>
            </div>
            {pinMsg && (
              <p
                className={`text-sm mt-2 ${pinMsg.ok ? "text-green-700" : "text-red-600"}`}
              >
                {pinMsg.text}
              </p>
            )}
          </div>

          <div className="mt-8">
            <div className="flex gap-6 border-b border-neutral-200 overflow-x-auto">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`pb-3 text-sm font-semibold whitespace-nowrap border-b-2 -mb-px ${tab === t ? "border-gold text-ink" : "border-transparent text-neutral-500"}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="pt-5 text-sm text-neutral-700 leading-relaxed">
              {tab === "Description" && (
                <p>
                  {p.desc} Comes in a gift box with a warranty card and a
                  cleaning cloth.
                </p>
              )}
              {tab === "Specifications" && (
                <dl className="divide-y divide-neutral-100">
                  {p.specs.map((s, i) => (
                    <div key={s} className="flex justify-between py-2.5">
                      <dt className="text-neutral-500">
                        {[
                          "Case",
                          "Material",
                          "Movement",
                          "Glass / Strap",
                          "Water resistance",
                        ][i] || "Feature"}
                      </dt>
                      <dd className="font-medium text-right">{s}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {tab === "Delivery & returns" && (
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    Free insured shipping across India. Delivery in 2–4 working
                    days.
                  </li>
                  <li>Cash on delivery available on all orders.</li>
                  <li>
                    Return within 7 days if the watch is unused and in its box.
                  </li>
                  <li>2-year warranty against manufacturing defects.</li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold mb-6">You may also like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {related.map((r) => (
              <ProductCard key={r.id} p={r} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile sticky buy bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-neutral-200 p-3 flex items-center gap-3">
        <div className="mr-auto">
          <p className="font-bold leading-none">{fmt(p.price)}</p>
          <p className="text-xs text-neutral-400 line-through">{fmt(p.mrp)}</p>
        </div>
        <button onClick={() => add(p.id)} className="btn-light !px-5">
          Add
        </button>
        <button
          onClick={() => {
            add(p.id);
            navigate("/checkout");
          }}
          className="btn-gold !px-6"
        >
          Buy now
        </button>
      </div>
    </div>
  );
}
