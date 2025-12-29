export default function ProductCard({ product }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12 }}>
      <img src={product.image} alt={product.title} style={{ width: "100%", height: 160, objectFit: "cover" }} />
      <h4>{product.title}</h4>
      <p>${product.price}</p>
      <p style={{ fontSize: 12 }}>{product.category}</p>
    </div>
  );
}
