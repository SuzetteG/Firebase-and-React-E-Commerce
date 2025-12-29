import { db } from "../firebase";
import { collection, addDoc, getDocs, query, where, orderBy, doc, getDoc, serverTimestamp } from "firebase/firestore";

export async function createOrder({ userId, items, total }) {
  // Only store the required fields for each item
  const cleanItems = items.map((i) => ({
    id: i.id,
    title: i.title,
    price: Number(i.price),
    qty: Number(i.qty),
    image: i.image || "",
  }));

  const ref = await addDoc(collection(db, "orders"), {
    userId,
    items: cleanItems,
    total: Number(total),
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function fetchUserOrders(userId) {
  const q = query(collection(db, "orders"), where("userId", "==", userId), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchOrder(orderId) {
  const snap = await getDoc(doc(db, "orders", orderId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}
