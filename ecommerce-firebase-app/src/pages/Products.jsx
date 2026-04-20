
import { useEffect, useState } from "react";
import { getAllProducts, deleteProduct, addProduct, updateProduct } from "../services/productService";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", price: "", category: "", description: "" });

  const demoProducts = [
    {
      title: "Laptop",
      price: 999,
      category: "Electronics",
      description: "A powerful laptop"
    },
    {
      title: "Headphones",
      price: 199,
      category: "Audio",
      description: "Noise-cancelling headphones"
    },
    {
      title: "Coffee Mug",
      price: 15,
      category: "Kitchen",
      description: "A stylish mug for your coffee"
    },
    {
      title: "Smartphone",
      price: 799,
      category: "Electronics",
      description: "Latest model smartphone"
    }
  ];

  const loadProducts = async () => {
    setLoading(true);
    try {
      let data = await getAllProducts();
      // console.log("Fetched products:", data); // Remove or comment out for performance
      setProducts(data);
      setError("");
    } catch (err) {
      setError("Failed to load products: " + err.message);
      setProducts([]);
      // console.error("Error loading products:", err);
    } finally {
      setLoading(false);
    }
  };

  const resetDemoProducts = async () => {
    setLoading(true);
    setError("");
    console.log("[DEBUG] Starting resetDemoProducts");
    try {
      for (const p of demoProducts) {
        console.log("[DEBUG] Adding product", p);
        await addProduct(p);
        console.log("[DEBUG] Added product", p);
      }
      console.log("[DEBUG] All demo products added, loading products...");
      await loadProducts();
      console.log("[DEBUG] Products loaded after reset");
    } catch (err) {
      setError("Failed to reset demo products: " + err.message);
      console.error("[DEBUG] Error in resetDemoProducts", err);
    }
    setLoading(false);
    console.log("[DEBUG] Finished resetDemoProducts");
  };

  useEffect(() => {
    // Show demo products instantly
    setProducts(demoProducts);
    // Then try to load from Firestore
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setEditForm({
      title: product.title,
      price: product.price,
      category: product.category,
      description: product.description
    });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleEditSave = async (id) => {
    await updateProduct(id, { ...editForm, price: Number(editForm.price) });
    setEditId(null);
    setEditForm({ title: "", price: "", category: "", description: "" });
    loadProducts();
  };

  const handleEditCancel = () => {
    setEditId(null);
    setEditForm({ title: "", price: "", category: "", description: "" });
  };

  return (
    <div>
      <h1 style={{color: 'red'}}>Product List</h1>
      <h2>Products</h2>
      {error && <div style={{color: 'red', fontWeight: 'bold'}}>{error}</div>}
      {loading && <div>Loading...</div>}
      {products.length === 0 && !loading && (
        <div style={{margin: '1rem 0'}}>
          <div style={{color: 'orange', fontWeight: 'bold'}}>No products available.</div>
          <button onClick={resetDemoProducts}>Reset Demo Products</button>
        </div>
      )}
      {products.map(product => (
        <div key={product.id} style={{ border: "1px solid #ccc", margin: "1rem 0", padding: "1rem" }}>
          {editId === product.id ? (
            <div>
              <input name="title" value={editForm.title} onChange={handleEditChange} placeholder="Title" />
              <input name="price" value={editForm.price} onChange={handleEditChange} placeholder="Price" type="number" min="0" step="0.01" />
              <input name="category" value={editForm.category} onChange={handleEditChange} placeholder="Category" />
              <textarea name="description" value={editForm.description} onChange={handleEditChange} placeholder="Description" />
              <button onClick={() => handleEditSave(product.id)}>Save</button>
              <button onClick={handleEditCancel}>Cancel</button>
            </div>
          ) : (
            <>
              <h3>{product.title}</h3>
              <p>${product.price}</p>
              <p>{product.category}</p>
              <p>{product.description}</p>
              <button onClick={() => handleEdit(product)}>Edit</button>
              <button onClick={() => handleDelete(product.id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
