import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { useCart } from "../context/CartContext";
import { fmt } from "../data/products";

export default function Cart() {
  const { lines, total, setQty } = useCart();

  if (lines.length === 0)
    return (
      <div className="container-x py-24 text-center">
        <Icon name="bag" size={56} className="mx-auto text-neutral-300" />
        <h1 className="text-2xl font-bold mt-4">Your cart is empty</h1>
        <p className="text-neutral-600 mt-1">
          Find a watch you like and add it here.
        </p>
        <Link to="/shop" className="btn-dark mt-6">
          Continue shopping
        </Link>
      </div>
    );

  return (
    <div className="container-x py-10">
      <h1 className="text-3xl font-bold mb-8">Your cart</h1>
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {lines.map(({ product: p, qty }) => (
            <div
              key={p.id}
              className="flex gap-4 p-4 rounded-2xl border border-neutral-200"
            >
              <Link
                to={`/product/${p.slug}`}
                className="w-24 h-24 sm:w-28 sm:h-28 bg-cream rounded-xl shrink-0"
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-contain p-1"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link
                  to={`/product/${p.slug}`}
                  className="font-semibold hover:text-gold-dark"
                >
                  {p.name}
                </Link>
                <p className="text-xs text-gold font-semibold uppercase tracking-widest mt-0.5">
                  {p.type}
                </p>
                <p className="text-sm text-neutral-600 mt-1">
                  {fmt(p.price)} each
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center border border-neutral-300 rounded-full text-sm">
                    <button
                      className="w-9 h-9"
                      onClick={() => setQty(p.id, qty - 1)}
                      aria-label="Decrease"
                    >
                      −
                    </button>
                    <span className="w-6 text-center">{qty}</span>
                    <button
                      className="w-9 h-9"
                      onClick={() => setQty(p.id, qty + 1)}
                      aria-label="Increase"
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="text-sm underline text-neutral-500 hover:text-red-600"
                    onClick={() => setQty(p.id, 0)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="font-bold">{fmt(p.price * qty)}</p>
            </div>
          ))}
        </div>

        <aside className="rounded-2xl bg-cream p-6 h-fit lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-semibold mb-5">
            Order summary
          </h2>
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{fmt(total)}</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span>Shipping</span>
            <span className="text-green-700 font-medium">Free</span>
          </div>
          <div className="flex justify-between font-bold text-xl border-t border-neutral-300 mt-4 pt-4">
            <span>Total</span>
            <span>{fmt(total)}</span>
          </div>
          <Link to="/checkout" className="btn-gold w-full mt-6">
            Proceed to checkout
          </Link>
          <Link to="/shop" className="block text-center text-sm underline mt-4">
            Continue shopping
          </Link>
          <p className="text-xs text-neutral-500 text-center mt-4">
            Cash on delivery · 7-day returns · 2-year warranty
          </p>
        </aside>
      </div>
    </div>
  );
}
