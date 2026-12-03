import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { PRODUCTS } from "../data/products";

const Ctx = createContext(null);

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => load("cart", {}));
  const [wish, setWish] = useState(() => load("wish", []));
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(items));
      localStorage.setItem("wish", JSON.stringify(wish));
    } catch {
      /* storage unavailable */
    }
  }, [items, wish]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const value = useMemo(() => {
    const lines = Object.entries(items)
      .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id), qty }))
      .filter((l) => l.product);
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      add: (id, qty = 1) => {
        setItems((c) => ({ ...c, [id]: Math.min(10, (c[id] || 0) + qty) }));
        showToast("Added to your cart");
      },
      setQty: (id, qty) =>
        setItems((c) => {
          const next = { ...c };
          if (qty <= 0) delete next[id];
          else next[id] = Math.min(10, qty);
          return next;
        }),
      clear: () => setItems({}),
      wish,
      toggleWish: (id) =>
        setWish((w) =>
          w.includes(id) ? w.filter((x) => x !== id) : [...w, id],
        ),
      drawer,
      openDrawer: () => setDrawer(true),
      closeDrawer: () => setDrawer(false),
      toast,
    };
  }, [items, wish, drawer, toast, showToast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
