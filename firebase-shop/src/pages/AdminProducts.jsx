import { useEffect, useState } from "react";
import { fetchProducts, createProduct, updateProduct, deleteProduct } from "../data/products.js";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: "", price: "", category: "", description: "", image: "" });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", price: "", category: "", description: "", image: "" });

  const load = () => fetchProducts().then(setProducts);
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await createProduct({ ...form, price: Number(form.price) });
    setForm({ title: "", price: "", category: "", description: "", image: "" });
    load();
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Manage Products</h2>

      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 500 }}>
        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button type="submit">Add Product</button>
      </form>

      <hr />

      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ddd", padding: 12, marginTop: 10 }}>
          {editId === p.id ? (
            <form
              style={{ display: "grid", gap: 8 }}
              onSubmit={async (e) => {
                e.preventDefault();
                await updateProduct(p.id, { ...editForm, price: Number(editForm.price) });
                setEditId(null);
                setEditForm({ title: "", price: "", category: "", description: "", image: "" });
                load();
              }}
            >
              <input
                placeholder="Title"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              />
              <input
                placeholder="Price"
                value={editForm.price}
                onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
              />
              <input
                placeholder="Category"
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
              />
              <input
                placeholder="Image URL"
                value={editForm.image}
                onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
              />
              <textarea
                placeholder="Description"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              />
              <div style={{ display: "flex", gap: 8 }}>
                <button type="submit">Save</button>
                <button type="button" onClick={() => setEditId(null)}>Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <strong>{p.title}</strong> — ${p.price}
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button
                  onClick={() => {
                    setEditId(p.id);
                    setEditForm({
                      title: p.title,
                      price: p.price,
                      category: p.category,
                      description: p.description,
                      image: p.image,
                    });
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={async () => {
                    if (window.confirm("Are you sure you want to delete this product?")) {
                        await deleteProduct(p.id);
                      load();
                    }
                  }}
                  style={{ color: "crimson" }}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
