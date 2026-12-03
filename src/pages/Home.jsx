import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Icon from "../components/Icon";
import Stars from "../components/Stars";
import { PRODUCTS, discount, fmt } from "../data/products";

const CATS = [
  {
    label: "Men",
    sub: "Everyday & statement",
    to: "/shop?category=Men",
    p: PRODUCTS[1],
  },
  {
    label: "Women",
    sub: "Elegant & light",
    to: "/shop?category=Women",
    p: PRODUCTS[4],
  },
  {
    label: "Chronograph",
    sub: "Sporty & precise",
    to: "/shop?type=Chronograph",
    p: PRODUCTS[0],
  },
  {
    label: "Automatic",
    sub: "No battery needed",
    to: "/shop?type=Automatic",
    p: PRODUCTS[5],
  },
];

const WHY = [
  ["truck", "Free shipping", "Insured delivery to every pincode in India."],
  ["shield", "2-year warranty", "Every watch is covered against defects."],
  ["refresh", "7-day returns", "Not happy? Send it back, no questions."],
  ["cash", "Pay your way", "Cash on delivery, UPI and cards."],
];

const REVIEWS = [
  [
    "Vikram S.",
    "Mumbai",
    5,
    "Arrived in two days and looks even better in person. The finish is great for the price.",
  ],
  [
    "Ananya R.",
    "Bengaluru",
    5,
    "They helped me with the strap size on WhatsApp before shipping. Fits perfectly.",
  ],
  [
    "Rohit M.",
    "New Delhi",
    4,
    "Wear it to office every day. Sapphire glass has no glare and no scratches so far.",
  ],
];

export default function Home() {
  const [tab, setTab] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const hero = PRODUCTS[0];
  const best = [...PRODUCTS]
    .sort((a, b) => b.reviews - a.reviews)
    .filter((p) => tab === "All" || p.type === tab)
    .slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="bg-ink text-white relative overflow-hidden">
        <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-gold/20 blur-3xl" />
        <div className="container-x relative py-14 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div className="animate-fadeUp">
            <p className="eyebrow">New collection</p>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-[1.1]">
              Wear a watch
              <br />
              you're <span className="text-gold italic">proud</span> of.
            </h1>
            <p className="mt-5 text-neutral-300 max-w-md leading-relaxed">
              Automatic, chronograph and dress watches for men and women. Up to
              30% off, free delivery across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-gold">
                Shop now <Icon name="arrow" size={16} />
              </Link>
              <Link
                to="/shop?category=Women"
                className="btn border border-white/30 hover:bg-white hover:text-ink"
              >
                For her
              </Link>
            </div>
            <div className="mt-10 flex gap-8 text-sm">
              {[
                ["50,000+", "Happy customers"],
                ["4.8★", "Average rating"],
                ["2 years", "Warranty"],
              ].map(([a, b]) => (
                <div key={b}>
                  <p className="text-xl font-bold">{a}</p>
                  <p className="text-neutral-400 text-xs">{b}</p>
                </div>
              ))}
            </div>
          </div>
          <Link
            to={`/product/${hero.slug}`}
            className="relative group justify-self-center w-full max-w-md"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={hero.img}
                alt={hero.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-5 left-4 right-4 bg-white text-ink rounded-2xl p-4 flex items-center justify-between shadow-xl">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-gold font-semibold">
                  Best seller
                </p>
                <p className="font-semibold">{hero.name}</p>
              </div>
              <div className="text-right">
                <p className="font-bold">{fmt(hero.price)}</p>
                <p className="text-xs text-neutral-400 line-through">
                  {fmt(hero.mrp)}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="container-x pt-24">
        <div className="text-center mb-10">
          <p className="eyebrow">Browse</p>
          <h2 className="text-3xl font-bold mt-2">Shop by category</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATS.map((c) => (
            <Link
              key={c.label}
              to={c.to}
              className="group relative rounded-2xl overflow-hidden bg-cream aspect-[4/5]"
            >
              <img
                src={c.p.img}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 p-4 text-white">
                <p className="font-display text-xl font-semibold">{c.label}</p>
                <p className="text-xs text-white/80">{c.sub}</p>
                <span className="inline-flex items-center gap-1 text-xs mt-2 text-gold-light group-hover:gap-2 transition-all">
                  Shop <Icon name="arrow" size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="container-x pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">Most loved</p>
            <h2 className="text-3xl font-bold mt-2">Best sellers</h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            {["All", "Chronograph", "Automatic", "Dress"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  tab === t
                    ? "bg-ink text-white border-ink"
                    : "border-neutral-300 hover:border-ink"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {best.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/shop" className="btn-light">
            View all watches
          </Link>
        </div>
      </section>

      {/* Offer banner */}
      <section className="container-x pt-24">
        <div className="rounded-3xl bg-gradient-to-r from-gold-dark to-gold text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/80">
              Limited time
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Up to {Math.max(...PRODUCTS.map(discount))}% off
            </h2>
            <p className="mt-2 text-white/90">
              On selected chronographs, automatics and ladies' watches.
            </p>
          </div>
          <Link
            to="/shop?sort=discount"
            className="btn bg-white text-ink hover:bg-ink hover:text-white"
          >
            Shop the sale
          </Link>
        </div>
      </section>

      {/* Why us */}
      <section className="container-x pt-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY.map(([icon, t, s]) => (
            <div
              key={t}
              className="rounded-2xl border border-neutral-200 p-5 hover:border-gold/60 hover:shadow-lg transition-all"
            >
              <div className="w-11 h-11 rounded-full bg-cream text-gold-dark flex items-center justify-center">
                <Icon name={icon} />
              </div>
              <p className="font-semibold mt-4">{t}</p>
              <p className="text-sm text-neutral-600 mt-1 leading-relaxed">
                {s}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-cream mt-24 py-20">
        <div className="container-x">
          <div className="text-center mb-10">
            <p className="eyebrow">Reviews</p>
            <h2 className="text-3xl font-bold mt-2">What customers say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {REVIEWS.map(([n, c, r, t]) => (
              <figure key={n} className="bg-white rounded-2xl p-6 shadow-sm">
                <Stars value={r} size={16} />
                <blockquote className="mt-3 text-neutral-700 leading-relaxed">
                  {t}
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold">{n}</span>{" "}
                  <span className="text-neutral-500">· {c}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-x pt-20">
        <div className="rounded-3xl bg-ink text-white p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold">
            Get 10% off your first order
          </h2>
          <p className="text-neutral-400 mt-2">
            Join our email list for new arrivals and offers. No spam.
          </p>
          {subscribed ? (
            <p className="mt-6 text-gold">
              Thanks! Check your inbox for your code.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (/^\S+@\S+\.\S+$/.test(email)) setSubscribed(true);
              }}
              className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="input !rounded-full !text-ink"
              />
              <button className="btn-gold">Subscribe</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
