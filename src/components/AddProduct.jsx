
import { useState } from "react";

export default function AddProduct({ onAdd }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || price === "" || Number(price) <= 0) {
      return;
    }

    setSaving(true);

    try {
      await onAdd({
        title: title.trim(),
        price: Number(price),
        description,
      });

      setTitle("");
      setPrice("");
      setDescription("");
    } catch (error) {
      alert("Could not add product. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E0E7E4] p-6 mb-10"
    >
      <h2 className="text-xl font-bold mb-5">
        Add New Product
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          className="border border-[#DCE5E2] p-3 outline-none focus:border-[#167D78]"
          placeholder="Product name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          className="border border-[#DCE5E2] p-3 outline-none focus:border-[#167D78]"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>

      <textarea
        className="border border-[#DCE5E2] p-3 w-full mt-4 outline-none focus:border-[#167D78]"
        placeholder="Product description"
        rows="3"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        type="submit"
        disabled={saving}
        className="bg-[#167D78] hover:bg-[#11645F] text-white px-6 py-3 mt-4 transition-colors disabled:opacity-50"
      >
        {saving ? "Adding Product..." : "Add Product"}
      </button>
    </form>
  );
}
