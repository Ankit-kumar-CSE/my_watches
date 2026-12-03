import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { useCart } from "../context/CartContext";
import { fmt } from "../data/products";

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  pincode: "",
  payment: "cod",
};

export default function Checkout() {
  const { lines, total, clear } = useCart();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Enter your name";
    if (!/^[6-9]\d{9}$/.test(form.phone))
      err.phone = "Enter a valid 10-digit mobile number";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
      err.email = "Enter a valid email";
    if (!form.address.trim()) err.address = "Enter your address";
    if (!form.city.trim()) err.city = "Enter your city";
    if (!/^[1-9]\d{5}$/.test(form.pincode))
      err.pincode = "Enter a valid 6-digit pincode";
    setErrors(err);
    if (Object.keys(err).length) return;
    // TODO: send the order to your backend / payment gateway here.
    setOrder({
      id: "MW" + Date.now().toString().slice(-8),
      total,
      name: form.name,
      payment: form.payment,
    });
    clear();
  };

  if (order)
    return (
      <div className="container-x max-w-xl py-20 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center">
          <Icon name="check" size={32} />
        </div>
        <h1 className="text-3xl font-bold mt-6">Thank you, {order.name}!</h1>
        <p className="mt-3 text-neutral-700">
          Order <b>{order.id}</b> for {fmt(order.total)} is placed.
        </p>
        <p className="mt-1 text-sm text-neutral-500">
          {order.payment === "cod"
            ? "Pay when it arrives."
            : "We will send a UPI payment link to your phone."}{" "}
          We will call to confirm before shipping.
        </p>
        <Link to="/shop" className="btn-dark mt-8">
          Continue shopping
        </Link>
      </div>
    );

  if (lines.length === 0)
    return (
      <div className="container-x py-24 text-center">
        <p className="font-display text-2xl">Your cart is empty</p>
        <Link to="/shop" className="btn-dark mt-6">
          Shop watches
        </Link>
      </div>
    );

  const field = (label, k, rest = {}) => (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input
        className={`input mt-1 ${errors[k] ? "!border-red-500" : ""}`}
        value={form[k]}
        onChange={set(k)}
        {...rest}
      />
      {errors[k] && <span className="text-xs text-red-600">{errors[k]}</span>}
    </label>
  );

  return (
    <div className="container-x py-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <form onSubmit={submit} noValidate className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <section className="rounded-2xl border border-neutral-200 p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold">
              Delivery details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {field("Full name", "name", { autoComplete: "name" })}
              {field("Mobile number", "phone", {
                inputMode: "numeric",
                maxLength: 10,
                autoComplete: "tel",
              })}
            </div>
            {field("Email (optional)", "email", {
              type: "email",
              autoComplete: "email",
            })}
            {field("Address", "address", { autoComplete: "street-address" })}
            <div className="grid sm:grid-cols-2 gap-4">
              {field("City", "city", { autoComplete: "address-level2" })}
              {field("Pincode", "pincode", {
                inputMode: "numeric",
                maxLength: 6,
                autoComplete: "postal-code",
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-neutral-200 p-6 space-y-3">
            <h2 className="font-display text-xl font-semibold">Payment</h2>
            {[
              ["cod", "Cash on delivery", "Pay when your watch arrives"],
              ["upi", "UPI", "We will send you a payment link"],
            ].map(([v, l, d]) => (
              <label
                key={v}
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer ${form.payment === v ? "border-gold bg-cream" : "border-neutral-200"}`}
              >
                <input
                  type="radio"
                  name="payment"
                  className="mt-1 accent-[#b8924a]"
                  value={v}
                  checked={form.payment === v}
                  onChange={set("payment")}
                />
                <span>
                  <span className="block font-medium text-sm">{l}</span>
                  <span className="block text-xs text-neutral-500">{d}</span>
                </span>
              </label>
            ))}
          </section>
        </div>

        <aside className="rounded-2xl bg-cream p-6 h-fit lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-semibold mb-4">
            Order summary
          </h2>
          <ul className="space-y-3">
            {lines.map(({ product: p, qty }) => (
              <li key={p.id} className="flex items-center gap-3 text-sm">
                <div className="w-14 h-14 bg-white rounded-lg shrink-0">
                  <img
                    src={p.img}
                    alt=""
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                <span className="flex-1">
                  {p.name} <span className="text-neutral-500">× {qty}</span>
                </span>
                <span className="font-medium">{fmt(p.price * qty)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between text-sm mt-5">
            <span>Shipping</span>
            <span className="text-green-700 font-medium">Free</span>
          </div>
          <div className="flex justify-between font-bold text-xl border-t border-neutral-300 mt-4 pt-4">
            <span>Total</span>
            <span>{fmt(total)}</span>
          </div>
          <button type="submit" className="btn-gold w-full mt-6">
            Place order
          </button>
        </aside>
      </form>
    </div>
  );
}
