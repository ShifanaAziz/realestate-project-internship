// src/pages/admin/AdminProperties.jsx
import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminProperties() {
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState({
    title: "",
    price: "",
    location: "",
    description: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProperties = async () => {
    try {
      const res = await api.get("/properties");
      setProperties(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch properties");
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const payload = {
        ...form,
        price: Number(form.price),
      };
      const res = await api.post("/properties/admin/property", payload);
      setProperties((p) => [res.data, ...p]);
      setForm({ title: "", price: "", location: "", description: "", image: "" });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Create failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete property?")) return;
    try {
      await api.delete(`/properties/admin/property/${id}`);
      setProperties((p) => p.filter((x) => x._id !== id));
    } catch (err) {
      console.error(err);
      setError("Delete failed");
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Manage Properties</h2>

      <form onSubmit={handleCreate} className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})} placeholder="Title" className="p-2 border rounded" />
        <input value={form.price} onChange={(e)=>setForm({...form, price:e.target.value})} placeholder="Price" className="p-2 border rounded" />
        <input value={form.location} onChange={(e)=>setForm({...form, location:e.target.value})} placeholder="Location" className="p-2 border rounded" />
        <input value={form.image} onChange={(e)=>setForm({...form, image:e.target.value})} placeholder="Image URL" className="p-2 border rounded" />
        <textarea value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})} placeholder="Description" className="p-2 border rounded md:col-span-2" />
        <button type="submit" disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded md:col-span-2">
          {loading ? "Creating..." : "Create Property"}
        </button>
      </form>

      {error && <div className="mb-4 text-red-600">{error}</div>}

      <div className="grid md:grid-cols-3 gap-4">
        {properties.map((p) => (
          <div key={p._id} className="bg-white border rounded overflow-hidden">
            <img src={p.image || "https://via.placeholder.com/400"} alt={p.title} className="w-full h-40 object-cover" />
            <div className="p-3">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-600">{p.location}</p>
              <p className="mt-1 font-medium">${p.price}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={()=>handleDelete(p._id)} className="text-sm bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                {/* Edit can open a modal or new route - keep for later */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
