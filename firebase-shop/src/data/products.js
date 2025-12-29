import { db } from "../firebase";
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, serverTimestamp } from "firebase/firestore";

const productsRef = collection(db, "products");

export async function fetchProducts() {
  console.log("Firestore projectId:", db.app.options.projectId);
  try {
    const snap = await getDocs(productsRef);
    console.log("Products docs:", snap.size);
    console.log("First product:", snap.docs[0]?.data());
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.error("fetchProducts failed:", e);
    return [];
  }
}


export async function createProduct(product) {
  const docRef = await addDoc(productsRef, { ...product, createdAt: serverTimestamp() });
  return docRef.id;
}


export async function updateProduct(productId, updates) {
  await updateDoc(doc(db, "products", productId), updates);
}


export async function deleteProduct(productId) {
  await deleteDoc(doc(db, "products", productId));
}
