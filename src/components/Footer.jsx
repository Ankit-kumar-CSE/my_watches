import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-ink text-neutral-400 text-sm mt-20">
      <div className="container-x py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold text-white">
            MY<span className="text-gold">WATCHES</span>
          </p>
          <p className="mt-3 leading-relaxed">
            Good watches at fair prices, delivered to your door anywhere in
            India.
          </p>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Shop</p>
          <ul className="space-y-2.5">
            <li>
              <Link to="/shop" className="hover:text-white">
                All watches
              </Link>
            </li>
            <li>
              <Link to="/shop?category=Men" className="hover:text-white">
                Men
              </Link>
            </li>
            <li>
              <Link to="/shop?category=Women" className="hover:text-white">
                Women
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Help</p>
          <ul className="space-y-2.5">
            <li>Shipping &amp; delivery</li>
            <li>Returns (7 days)</li>
            <li>Warranty (2 years)</li>
            <li>Track your order</li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Contact</p>
          <ul className="space-y-2.5">
            <li>concierge@mywatches.in</li>
            <li>Connaught Place, New Delhi</li>
            <li>Bandra West, Mumbai</li>
          </ul>
          <p className="mt-5 text-xs">
            We accept UPI · RuPay · Visa · Mastercard · COD
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 text-center text-xs py-5">
        © 2025 MY WATCHES. All rights reserved.
      </div>
    </footer>
  );
}
