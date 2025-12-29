import { useEffect, useState } from "react";
import { fetchProducts } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((e) => {
        setError(e);
        console.error("fetchProducts failed:", e);
      });
  }, []);

  return (
    <div style={{ padding: 12 }}>
      <h2>Products</h2>
      {error && <p style={{ color: 'red' }}>Error loading products. Check console for details.</p>}
      {products.length === 0 && !error ? <p>No products found in Firestore.</p> : null}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
