import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Icon from "./Icon";

const LINKS = [
  ["All Watches", "/shop"],
  ["Men", "/shop?category=Men"],
  ["Women", "/shop?category=Women"],
  ["Chronograph", "/shop?type=Chronograph"],
  ["Automatic", "/shop?type=Automatic"],
];

export default function Header() {
  const { count, wish, openDrawer, toast } = useCart();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
    setSearching(false);
  };

  return (
    <>
      <div className="bg-ink text-white/90 text-xs text-center py-2 px-4">
        Free shipping across India &nbsp;·&nbsp; Cash on delivery &nbsp;·&nbsp;
        2-year warranty
      </div>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-neutral-200">
        <div className="container-x h-16 flex items-center gap-4">
          <button
            className="lg:hidden -ml-2 p-2"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
          <Link to="/" className="font-display text-xl font-bold tracking-wide">
            MY<span className="text-gold">WATCHES</span>
          </Link>
          <nav className="hidden lg:flex gap-7 text-sm font-medium ml-8">
            {LINKS.map(([l, to]) => (
              <Link
                key={l}
                to={to}
                className="relative py-1 text-neutral-700 hover:text-ink after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-gold hover:after:w-full after:transition-all"
              >
                {l}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            {searching ? (
              <form onSubmit={submit} className="hidden sm:block">
                <input
                  autoFocus
                  className="input !py-2 !rounded-full w-56"
                  placeholder="Search watches…"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onBlur={() => !q && setSearching(false)}
                />
              </form>
            ) : (
              <button
                className="p-2 hidden sm:block"
                onClick={() => setSearching(true)}
                aria-label="Search"
              >
                <Icon name="search" />
              </button>
            )}
            <Link
              to="/shop?wishlist=1"
              className="relative p-2"
              aria-label="Wishlist"
            >
              <Icon name="heart" />
              {wish.length > 0 && (
                <span className="absolute top-0.5 right-0 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {wish.length}
                </span>
              )}
            </Link>
            <button
              className="relative p-2"
              onClick={openDrawer}
              aria-label="Open cart"
            >
              <Icon name="bag" />
              {count > 0 && (
                <span className="absolute top-0.5 right-0 bg-ink text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 flex flex-col gap-4 text-sm font-medium">
            <form onSubmit={submit}>
              <input
                className="input"
                placeholder="Search watches…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </form>
            {LINKS.map(([l, to]) => (
              <Link key={l} to={to} onClick={() => setOpen(false)}>
                {l}
              </Link>
            ))}
          </div>
        )}
      </header>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] animate-fadeUp bg-ink text-white text-sm pl-4 pr-2 py-2 rounded-full shadow-2xl flex items-center gap-3">
          <Icon name="check" size={16} className="text-gold" />
          {toast}
          <button
            onClick={openDrawer}
            className="bg-gold rounded-full px-3 py-1 text-xs font-semibold"
          >
            View cart
          </button>
        </div>
      )}
    </>
  );
}
