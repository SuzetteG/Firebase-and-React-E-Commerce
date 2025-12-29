import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchOrder } from "../data/orders.js";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetchOrder(id).then(setOrder);
  }, [id]);

  if (!order) return <p style={{ padding: 12 }}>Loading...</p>;

  return (
    <div style={{ padding: 12 }}>
      <h2>Order Details</h2>
      <p><strong>Order:</strong> {order.id}</p>
      <p><strong>Total:</strong> ${order.total}</p>

      <h3>Items</h3>
      {order.items.map((i) => (
        <div key={i.id} style={{ borderBottom: "1px solid #ddd", padding: 8 }}>
          {i.title} — ${i.price} x {i.qty}
        </div>
      ))}
    </div>
  );
}
