"use client";

import { useState } from "react";

export default function ProductForm({ categories }: { categories: { id: string; name: string }[] }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const imageFile = formData.get("image") as File | null;
    let imageUrl = "";
    let publicId = "";

    if (imageFile && imageFile.size > 0) {
      const uploadData = new FormData();
      uploadData.append("file", imageFile);
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: uploadData,
      });
      const uploadJson = await uploadRes.json();
      if (uploadRes.ok) {
        imageUrl = uploadJson.url;
        publicId = uploadJson.publicId;
      }
    }

    const payload = {
      name: formData.get("name"),
      slug: formData.get("slug"),
      description: formData.get("description"),
      basePrice: Number(formData.get("basePrice")),
      stock: Number(formData.get("stock")),
      categoryId: formData.get("categoryId"),
      variants: [
        {
          label: formData.get("variantLabel"),
          price: Number(formData.get("variantPrice")),
          stock: Number(formData.get("variantStock")),
        },
      ],
      imageUrl,
      publicId,
    };

    await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setLoading(false);
    window.location.reload();
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow">
      <h2 className="text-lg font-semibold">Add product</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <input name="name" placeholder="Name" required className="rounded-lg border border-slate-200 px-3 py-2" />
        <input name="slug" placeholder="Slug" required className="rounded-lg border border-slate-200 px-3 py-2" />
        <input name="basePrice" type="number" placeholder="Base price" required className="rounded-lg border border-slate-200 px-3 py-2" />
        <input name="stock" type="number" placeholder="Stock" required className="rounded-lg border border-slate-200 px-3 py-2" />
        <select name="categoryId" className="rounded-lg border border-slate-200 px-3 py-2" required>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <input name="variantLabel" placeholder="Variant label" required className="rounded-lg border border-slate-200 px-3 py-2" />
        <input name="variantPrice" type="number" placeholder="Variant price" required className="rounded-lg border border-slate-200 px-3 py-2" />
        <input name="variantStock" type="number" placeholder="Variant stock" required className="rounded-lg border border-slate-200 px-3 py-2" />
        <input name="image" type="file" accept="image/*" className="rounded-lg border border-slate-200 px-3 py-2" />
      </div>
      <textarea
        name="description"
        placeholder="Description"
        required
        className="mt-4 w-full rounded-lg border border-slate-200 px-3 py-2"
      />
      <button
        type="submit"
        disabled={loading}
        className="mt-4 rounded-full bg-brand-700 px-4 py-2 text-sm font-semibold text-white"
      >
        {loading ? "Saving..." : "Create product"}
      </button>
    </form>
  );
}
