import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../data/orders.js";
import { useAuth } from "../auth/useAuth.js";

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}
function setCart(items) {
  localStorage.setItem("cart", JSON.stringify(items));
}

export default function Cart() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [items, setItems] = useState(getCart());

  const total = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items]);

  const checkout = async () => {
    if (!user) return nav("/login");
    const orderId = await createOrder({ userId: user.uid, items, total });
    setCart([]);
    setItems([]);
    nav(`/orders/${orderId}`);
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Cart</h2>
      {items.length === 0 ? <p>No items.</p> : null}
      {items.map((i) => (
        <div key={i.id} style={{ borderBottom: "1px solid #ddd", padding: 8 }}>
          {i.title} — ${i.price} x {i.qty}
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
      <button disabled={items.length === 0} onClick={checkout}>Checkout</button>
    </div>
  );
}
