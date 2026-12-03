import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { fmt } from "../data/products";
import Icon from "./Icon";

const FREE_SHIPPING = 0; // shipping is free for all orders

export default function CartDrawer() {
  const { drawer, closeDrawer, lines, total, setQty, count } = useCart();
  if (!drawer) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={closeDrawer} />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-white flex flex-col animate-slideIn shadow-2xl">
        <div className="flex items-center justify-between px-5 h-16 border-b border-neutral-200">
          <h2 className="font-display text-xl font-semibold">
            Your cart ({count})
          </h2>
          <button
            onClick={closeDrawer}
            aria-label="Close cart"
            className="p-2 -mr-2"
          >
            <Icon name="close" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
            <Icon name="bag" size={44} className="text-neutral-300" />
            <p className="text-neutral-600">Your cart is empty.</p>
            <Link to="/shop" onClick={closeDrawer} className="btn-dark">
              Start shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 divide-y divide-neutral-100">
              {lines.map(({ product: p, qty }) => (
                <div key={p.id} className="flex gap-3 py-4">
                  <div className="w-20 h-20 bg-cream rounded-lg shrink-0">
                    <img
                      src={p.img}
                      alt=""
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm leading-snug">{p.name}</p>
                    <p className="text-sm text-neutral-500 mt-0.5">
                      {fmt(p.price)}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-neutral-300 rounded-full text-sm">
                        <button
                          className="w-8 h-8"
                          onClick={() => setQty(p.id, qty - 1)}
                          aria-label="Decrease"
                        >
                          −
                        </button>
                        <span className="w-5 text-center">{qty}</span>
                        <button
                          className="w-8 h-8"
                          onClick={() => setQty(p.id, qty + 1)}
                          aria-label="Increase"
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="text-xs underline text-neutral-500"
                        onClick={() => setQty(p.id, 0)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="font-semibold text-sm">{fmt(p.price * qty)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-neutral-200 p-5 space-y-3">
              <div className="flex justify-between text-sm text-neutral-600">
                <span>Shipping</span>
                <span className="text-green-700 font-medium">
                  {FREE_SHIPPING === 0 ? "Free" : fmt(FREE_SHIPPING)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{fmt(total)}</span>
              </div>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="btn-gold w-full"
              >
                Checkout
              </Link>
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="block text-center text-sm underline"
              >
                View full cart
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
