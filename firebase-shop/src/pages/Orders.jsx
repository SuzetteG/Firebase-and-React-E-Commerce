import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchUserOrders } from "../data/orders.js";
import { useAuth } from "../auth/useAuth.js";

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchUserOrders(user.uid).then(setOrders);
  }, [user.uid]);

  return (
    <div style={{ padding: 12 }}>
      <h2>Order History</h2>
      {orders.map((o) => (
        <div key={o.id} style={{ border: "1px solid #ddd", padding: 12, marginTop: 10 }}>
          <div>Order ID: {o.id}</div>
          <div>Total: ${o.total}</div>
          <Link to={`/orders/${o.id}`}>View details</Link>
        </div>
      ))}
    </div>
  );
}
