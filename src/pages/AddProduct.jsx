import { useState } from "react";

export default function AddProduct() {
  const [form, setForm] = useState({ name: "", desc: "", ingredients: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Product "${form.name}" added successfully!`);
    setForm({ name: "", desc: "", ingredients: "" });
  };

  return (
    <div>
      <h2>Add New Product</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <textarea
          placeholder="Description"
          value={form.desc}
          onChange={(e) => setForm({ ...form, desc: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Ingredients"
          value={form.ingredients}
          onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
          required
        />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}
