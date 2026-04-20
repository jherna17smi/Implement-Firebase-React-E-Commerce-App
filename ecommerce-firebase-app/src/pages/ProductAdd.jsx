import { useState } from "react";
import { addProduct } from "../services/productService";

export default function ProductAdd() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    description: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProduct({
        ...form,
        price: Number(form.price)
      });
      setMessage("Product added!");
      setForm({ title: "", price: "", category: "", description: "" });
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input name="price" placeholder="Price" value={form.price} onChange={handleChange} required type="number" min="0" step="0.01" />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
        <button type="submit">Add</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
